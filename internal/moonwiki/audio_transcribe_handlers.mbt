///|
const MaxAudioUploadBytes : Int32 = 16 * 1024 * 1024

///|
fn audio_extension_for_media_type(media_type : String) -> String? {
  let normalized = media_type.trim().to_lower().to_owned()
  if normalized.has_prefix("audio/wav") || normalized.has_prefix("audio/x-wav") {
    Some(".wav")
  } else if normalized.has_prefix("audio/webm") {
    Some(".webm")
  } else if normalized.has_prefix("audio/mp4") ||
    normalized.has_prefix("audio/x-m4a") ||
    normalized.has_prefix("audio/m4a") {
    Some(".m4a")
  } else if normalized.has_prefix("audio/mpeg") ||
    normalized.has_prefix("audio/mp3") {
    Some(".mp3")
  } else if normalized.has_prefix("audio/ogg") {
    Some(".ogg")
  } else {
    None
  }
}

///|
fn macos_speech_swift_script(wav_path : String, locale : String) -> String {
  let safe_locale = if locale.is_blank() || locale == "auto" {
    "en-US"
  } else {
    locale
  }
  let q_path = Json::string(wav_path).stringify()
  let q_locale = Json::string(safe_locale).stringify()
  "import Foundation\n" +
  "import Speech\n" +
  "let url = URL(fileURLWithPath: \{q_path})\n" +
  "let sem = DispatchSemaphore(value: 0)\n" +
  "var authStatus = SFSpeechRecognizer.authorizationStatus()\n" +
  "if authStatus == .notDetermined {\n" +
  "  SFSpeechRecognizer.requestAuthorization { st in authStatus = st; sem.signal() }\n" +
  "  _ = sem.wait(timeout: .now() + 10)\n" +
  "}\n" +
  "guard authStatus == .authorized else { fputs(\"speech_unauthorized\\n\", stderr); exit(2) }\n" +
  "guard let rec = SFSpeechRecognizer(locale: Locale(identifier: \{q_locale})) ?? SFSpeechRecognizer() else { fputs(\"recognizer_unavailable\\n\", stderr); exit(3) }\n" +
  "let req = SFSpeechURLRecognitionRequest(url: url)\n" +
  "if rec.supportsOnDeviceRecognition { req.requiresOnDeviceRecognition = true }\n" +
  "req.shouldReportPartialResults = false\n" +
  "var outText = \"\"\n" +
  "var failed = false\n" +
  "let done = DispatchSemaphore(value: 0)\n" +
  "rec.recognitionTask(with: req) { result, error in\n" +
  "  if let r = result, r.isFinal { outText = r.bestTranscription.formattedString; done.signal() }\n" +
  "  else if let e = error { fputs(\"\\(e.localizedDescription)\\n\", stderr); failed = true; done.signal() }\n" +
  "}\n" +
  "_ = done.wait(timeout: .now() + 30)\n" +
  "if failed { exit(4) }\n" +
  "print(outText)\n"
}

///|
async fn convert_audio_to_wav(input_path : String, wav_path : String) -> Bool {
  if input_path.has_suffix(".wav") {
    return true
  }
  let ffmpeg_candidates = [
    "/opt/homebrew/bin/ffmpeg", "/usr/local/bin/ffmpeg", "/usr/bin/ffmpeg",
  ]
  for bin in ffmpeg_candidates {
    let exists = @fs.exists(bin) catch { _ => false }
    if exists {
      let (code, _, _) = @process.collect_output(bin, [
        "-y", "-i", input_path, "-ar", "16000", "-ac", "1", "-f", "wav", wav_path,
      ]) catch {
        _ => continue
      }
      if code == 0 {
        return true
      }
    }
  }
  let (af_code, _, _) = @process.collect_output("/usr/bin/afconvert", [
    "-f", "WAVE", "-d", "LEI16@16000", "-c", "1", input_path, wav_path,
  ]) catch {
    _ => return false
  }
  af_code == 0
}

///|
async fn try_transcribe_local_whisper(
  wav_path : String,
  language : String,
) -> String? {
  let whisper_bins = [
    "/opt/homebrew/bin/whisper-cli", "/usr/local/bin/whisper-cli", "/opt/homebrew/bin/whisper",
  ]
  for bin in whisper_bins {
    let exists = @fs.exists(bin) catch { _ => false }
    if !exists {
      continue
    }
    let args : Array[String] = ["-f", wav_path, "--no-timestamps"]
    if !language.is_blank() && language != "auto" {
      args.push("-l")
      args.push(language)
    }
    let (code, stdout, _) = @process.collect_output(bin, args) catch {
      _ => continue
    }
    if code == 0 {
      let text = (stdout.text() catch { _ => "" }).trim().to_owned()
      if !text.is_blank() {
        return Some(text)
      }
    }
  }
  None
}

///|
async fn try_transcribe_macos_speech(
  wav_path : String,
  language : String,
) -> String? {
  let swift_bin = "/usr/bin/swift"
  let exists = @fs.exists(swift_bin) catch { _ => false }
  if !exists {
    return None
  }
  let script = macos_speech_swift_script(wav_path, language)
  let (code, stdout, _) = @process.collect_output(swift_bin, ["-e", script]) catch {
    _ => return None
  }
  if code == 0 {
    let text = (stdout.text() catch { _ => "" }).trim().to_owned()
    if !text.is_blank() {
      return Some(text)
    }
  }
  None
}

///|
async fn try_transcribe_moongate_fallback(
  audio_path : String,
  language : String,
) -> String? {
  let args : Array[String] = [
    "-sS",
    "--max-time",
    "30",
    "-X",
    "POST",
    "http://127.0.0.1:15721/v1/audio/transcriptions",
    "-H",
    "Authorization: Bearer moongate-local",
    "-F",
    "file=@\{audio_path}",
    "-F",
    "model=whisper-1",
  ]
  if !language.is_blank() && language != "auto" {
    args.push("-F")
    args.push("language=\{language}")
  }
  let (code, stdout, _) = @process.collect_output("/usr/bin/curl", args) catch {
    _ => return None
  }
  if code != 0 {
    return None
  }
  let raw = (stdout.text() catch { _ => "" }).trim().to_owned()
  let parsed = @json.parse(raw) catch { _ => return None }
  match parsed {
    { "text": String(text), .. } if !text.trim().is_blank() =>
      Some(text.trim().to_owned())
    _ => None
  }
}

///|
async fn handle_audio_transcribe(
  body : &@io.Reader,
  method_ : @http.RequestMethod,
  conn : @http.ServerConnection,
) -> Unit {
  let payload = match read_json_body(body) {
    Some(json) => json
    None => {
      send_api_error(conn, method_, 400, "Bad Request", "Invalid JSON body")
      return
    }
  }
  let data_base64 = json_string(payload, "data_base64", default="")
  let media_type = json_string(payload, "media_type", default="audio/webm")
  let language = json_string(payload, "language", default="auto")
  if data_base64.trim().is_blank() {
    send_api_error(conn, method_, 400, "Bad Request", "data_base64 is required")
    return
  }
  let ext = match audio_extension_for_media_type(media_type) {
    Some(ext) => ext
    None => {
      send_api_error(
        conn,
        method_,
        400,
        "Bad Request",
        "Unsupported audio media_type: \{media_type}",
      )
      return
    }
  }
  let bytes = @base64.decode(data_base64.trim(), ignore_whitespace=true) catch {
    _ => {
      send_api_error(conn, method_, 400, "Bad Request", "Invalid base64 audio")
      return
    }
  }
  if bytes.length() == 0 || bytes.length() > MaxAudioUploadBytes {
    send_api_error(
      conn, method_, 400, "Bad Request", "Audio payload must be between 1 byte and 16 MiB",
    )
    return
  }
  let stamp = @async.now().to_string()
  let raw_path = "/tmp/moondesk-audio-\{stamp}\{ext}"
  let wav_path = if ext == ".wav" {
    raw_path
  } else {
    "/tmp/moondesk-audio-\{stamp}.wav"
  }
  @nativefs.write_bytes_to_file(raw_path, bytes) catch {
    _ => {
      send_api_error(
        conn, method_, 500, "Internal Server Error", "Failed to stage audio",
      )
      return
    }
  }
  defer {
    @nativefs.remove_file(raw_path) catch {
      _ => ()
    }
    if wav_path != raw_path {
      @nativefs.remove_file(wav_path) catch {
        _ => ()
      }
    }
  }
  let wav_ready = convert_audio_to_wav(raw_path, wav_path)
  let (text, engine) = if wav_ready {
    match try_transcribe_local_whisper(wav_path, language) {
      Some(t) => (Some(t), "local-whisper")
      None =>
        match try_transcribe_macos_speech(wav_path, language) {
          Some(t) => (Some(t), "macos-speech")
          None =>
            match try_transcribe_moongate_fallback(wav_path, language) {
              Some(t) => (Some(t), "moongate")
              None => (None, "unavailable")
            }
        }
    }
  } else {
    match try_transcribe_moongate_fallback(raw_path, language) {
      Some(t) => (Some(t), "moongate")
      None => (None, "unavailable")
    }
  }
  match text {
    Some(transcript) =>
      send_json(conn, method_, {
        "ok": true,
        "text": transcript,
        "engine": engine,
        "language": language,
      })
    None =>
      send_api_error(
        conn, method_, 503, "Service Unavailable", "No local speech recognizer (whisper-cli / macOS Speech) or MoonGate transcription endpoint produced a transcript.",
      )
  }
}
