///|
test "paths select language aliases, special config files and plain text" {
  for
    pair in [
      ("测试/FILE.MBT", "MoonBit"),
      ("script.mbtx", "MoonBit"),
      ("lib/moon.pkg", "MoonBit"),
      ("docs/README.mdx", "Markdown"),
      ("notes/book.typ", "Typst"),
      ("test.py", "Python"),
      ("index.d.ts", "TypeScript"),
      ("src/mod.mjs", "JavaScript"),
      ("main.tsx", "TSX"),
      ("x.json", "JSON"),
      ("page.htm", "HTML"),
      ("app.css", "CSS"),
      ("lib/main.tex", "LaTeX"),
      ("server/main.go", "Go"),
      ("Main.java", "Java"),
      ("main.rs", "Rust"),
      ("kernel.hpp", "C++"),
      ("init.zsh", "Shell"),
      ("Dockerfile.dev", "Dockerfile"),
      ("nginx.conf", "Nginx"),
      ("data.yml", "YAML"),
      ("docs.md/unknown", "Plain text"),
      ("", "Plain text"),
      ("bundle.random", "Plain text"),
    ] {
    assert_eq(@source_syntax.language_label(pair.0), pair.1, msg=pair.0)
  }
}
