(() => {
  if (window.__moondeskVoiceInputInstalled) return;
  window.__moondeskVoiceInputInstalled = true;

  const STYLE_ID = "moondesk-voice-input-style";
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .moondesk-voice-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        border: 1px solid rgba(120, 130, 150, 0.28);
        background: transparent;
        color: inherit;
        cursor: pointer;
        font-size: 15px;
        line-height: 1;
        transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
      }
      .moondesk-voice-btn:hover { background: rgba(120, 130, 150, 0.14); }
      .moondesk-voice-btn.recording {
        background: rgba(220, 38, 38, 0.16);
        border-color: rgba(220, 38, 38, 0.7);
        color: #dc2626;
        animation: moondesk-voice-pulse 1.2s infinite;
      }
      .moondesk-voice-btn.transcribing { opacity: 0.65; cursor: wait; }
      @keyframes moondesk-voice-pulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.35); }
        50% { box-shadow: 0 0 0 6px rgba(220, 38, 38, 0); }
      }
    `;
    document.head.appendChild(style);
  }

  function insertTextIntoTextarea(textarea, text) {
    if (!textarea || !text) return;
    const prev = textarea.value || "";
    const sep = prev && !prev.endsWith(" ") && !prev.endsWith("\n") ? " " : "";
    const next = prev + sep + text;
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set;
    if (setter) setter.call(textarea, next);
    else textarea.value = next;
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    textarea.dispatchEvent(new Event("change", { bubbles: true }));
    textarea.focus();
  }

  async function blobToBase64(blob) {
    const buf = await blob.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function createVoiceButton(getTextarea) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "moondesk-voice-btn";
    btn.dataset.testid = "moondesk-voice-input";
    btn.title = "Voice input (click to speak, click again to transcribe)";
    btn.setAttribute("aria-label", "Voice input");
    btn.textContent = "🎙";

    let recorder = null;
    let stream = null;
    let chunks = [];
    let speechRec = null;

    const reset = () => {
      btn.classList.remove("recording", "transcribing");
      btn.textContent = "🎙";
      btn.title = "Voice input (click to speak, click again to transcribe)";
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
      }
      recorder = null;
      chunks = [];
    };

    btn.addEventListener("click", async () => {
      // Stop active recording
      if (speechRec) {
        try { speechRec.stop(); } catch (_) {}
        speechRec = null;
        reset();
        return;
      }
      if (recorder && recorder.state === "recording") {
        btn.classList.remove("recording");
        btn.classList.add("transcribing");
        btn.textContent = "…";
        btn.title = "Transcribing audio…";
        recorder.stop();
        return;
      }

      // Prefer MediaRecorder -> POST /api/audio/transcribe (local whisper / macOS Speech / MoonGate)
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== "undefined") {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
            ? "audio/webm;codecs=opus"
            : MediaRecorder.isTypeSupported("audio/mp4")
              ? "audio/mp4"
              : "";
          recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
          chunks = [];
          recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) chunks.push(ev.data);
          };
          recorder.onstop = async () => {
            try {
              const type = recorder.mimeType || "audio/webm";
              const blob = new Blob(chunks, { type });
              const data_base64 = await blobToBase64(blob);
              const lang = (document.documentElement.lang || navigator.language || "auto");
              const res = await fetch("/api/audio/transcribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ data_base64, media_type: type.split(";")[0], language: lang }),
              });
              const json = await res.json().catch(() => ({}));
              if (res.ok && json.text) {
                insertTextIntoTextarea(getTextarea(), json.text);
              } else {
                btn.title = json.message || "Transcription unavailable";
              }
            } catch (err) {
              btn.title = "Voice transcription error: " + String(err);
            } finally {
              reset();
            }
          };
          recorder.start();
          btn.classList.add("recording");
          btn.textContent = "⏹";
          btn.title = "Recording… click to stop and transcribe";
          return;
        } catch (_) {
          reset();
        }
      }

      // Fallback: browser Web Speech API
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        speechRec = new SR();
        speechRec.lang = document.documentElement.lang || navigator.language || "zh-CN";
        speechRec.interimResults = false;
        speechRec.onresult = (ev) => {
          const text = Array.from(ev.results).map((r) => r[0]?.transcript || "").join(" ").trim();
          if (text) insertTextIntoTextarea(getTextarea(), text);
        };
        speechRec.onerror = () => { speechRec = null; reset(); };
        speechRec.onend = () => { speechRec = null; reset(); };
        btn.classList.add("recording");
        btn.textContent = "⏹";
        btn.title = "Listening… click to stop";
        speechRec.start();
      } else {
        btn.title = "Microphone not available in this browser";
      }
    });

    return btn;
  }

  function mountVoiceButtons() {
    // 1. MoonCode composer (.composer-footer near attach-image)
    document.querySelectorAll(".composer-footer").forEach((footer) => {
      if (footer.querySelector('[data-testid="moondesk-voice-input"]')) return;
      const composer = footer.closest("form, section, .mooncode-composer, .composer") || footer.parentElement;
      const btn = createVoiceButton(() => composer && composer.querySelector("textarea"));
      const attach = footer.querySelector('[data-testid="mooncode-attach-image"]');
      if (attach && attach.nextSibling) footer.insertBefore(btn, attach.nextSibling);
      else footer.appendChild(btn);
    });

    // 2. MoonWiki composer (any wiki chat composer container with a textarea)
    document.querySelectorAll(".wiki-chat-composer, .wiki-chat-actions, [data-testid='wiki-chat-composer']").forEach((host) => {
      const container = host.closest("form, section, .wiki-chat-panel") || host.parentElement;
      if (!container || container.querySelector('[data-testid="moondesk-voice-input"]')) return;
      const target = container.querySelector(".wiki-chat-actions, .wiki-chat-composer-footer") || host;
      const btn = createVoiceButton(() => container.querySelector("textarea"));
      target.appendChild(btn);
    });
  }

  const observer = new MutationObserver(() => mountVoiceButtons());
  if (document.body) {
    mountVoiceButtons();
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    window.addEventListener("DOMContentLoaded", () => {
      mountVoiceButtons();
      observer.observe(document.body, { childList: true, subtree: true });
    });
  }
})();
