///|
/// Add the upstream Typst grammar until it ships in codemirror-lang.
let registry : @syntax.Registry = @syntax.Registry::new(
  [..@languages.all(), ..@typst.languages()][:],
) catch {
  clash => abort("Duplicate source language: \{clash}")
}

///|
/// Keep names and aliases, never the stateful tokenizer, in the shared index.
let aliases : Map[String, String] = {
  let entries = Map([])
  for lang in registry.languages() {
    entries[lang.name] = lang.name
    for other in lang.aliases {
      entries[other] = lang.name
    }
  }
  entries
}

///|
fn language(path : String) -> String {
  let base = path.rev_after("/").unwrap_or(path[:])
  let file = base.rev_after("\\").unwrap_or(base).to_lower()
  match file {
    "moon.mod" | "moon.work" | "moon.pkg" => return "moon_config"
    "dockerfile" => return "dockerfile"
    "cmakelists.txt" => return "cmake"
    "nginx.conf" => return "nginx"
    ".bashrc" | ".zshrc" | ".profile" | ".bash_profile" => return "shell"
    ".env" => return "properties"
    _ if file.has_prefix("dockerfile.") => return "dockerfile"
    _ if file.has_prefix(".env.") => return "properties"
    _ => ()
  }
  guard file.rev_split_once(".") is Some((stem, suffix)) else { return "" }
  // Prefer registered compound suffixes such as vb.net over a final ".net".
  if stem.rev_after(".") is Some(prefix) &&
    aliases.get(prefix.to_owned() + "." + suffix.to_owned()) is Some(name) {
    return name
  }
  match suffix {
    "mbti" => "moonbit"
    "mdx" => "markdown"
    "pyi" | "pyw" => "python"
    "hh" | "hxx" => "cpp"
    "kts" => "kotlin"
    "mli" => "ocaml"
    "mm" => "objective-c++"
    "fs" | "fsx" => "fsharp"
    "bashrc" | "zshrc" | "ksh" => "shell"
    _ => aliases.get(suffix.to_owned()).unwrap_or("")
  }
}

///|
/// Create an independent tokenizer for diagnostics using the editor's language.
///
/// ```mbt check
/// test {
///   assert_true(@source_syntax.diagnostic_tokenizer("src/main.mbti") is Some(_))
///   assert_true(@source_syntax.diagnostic_tokenizer("unknown.unknown") is None)
/// }
/// ```
pub fn diagnostic_tokenizer(path : String) -> @syntax.Tokenizer? {
  registry.tokenizer(language(path))
}

///|
/// Display name of the language used for this file. The path is untouched.
///
/// ```mbt check
/// test {
///   assert_eq(@source_syntax.language_label("lib/main.mbti"), "MoonBit")
/// }
/// ```
pub fn language_label(path : String) -> String {
  match language(path) {
    "" => "Plain text"
    "moonbit" | "moon_config" => "MoonBit"
    "markdown" | "gfm" | "yaml-frontmatter" => "Markdown"
    "javascript" => "JavaScript"
    "typescript" => "TypeScript"
    "stex" => "LaTeX"
    "cpp" => "C++"
    "csharp" => "C#"
    "fsharp" => "F#"
    "objective-c" => "Objective-C"
    "objective-c++" => "Objective-C++"
    "ocaml" => "OCaml"
    "htmlmixed" => "HTML"
    "jsonld" => "JSON-LD"
    "cmake" => "CMake"
    "powershell" => "PowerShell"
    "dockerfile" => "Dockerfile"
    "postgres" => "PostgreSQL"
    "mysql" => "MySQL"
    "sqlite" => "SQLite"
    "css"
    | "scss"
    | "html"
    | "xml"
    | "http"
    | "json"
    | "jsonc"
    | "jsx"
    | "tsx"
    | "php"
    | "toml"
    | "yaml"
    | "sql"
    | "plsql"
    | "mssql"
    | "glsl" as name => name.to_upper()
    name => name[:1].to_upper().to_owned() + name[1:].to_owned()
  }
}
