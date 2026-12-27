# CodeMirror editor for MoonDesk

This is the browser editor subset of [bobzhang/codemirror.mbt 0.4.0](https://github.com/bobzhang/codemirror.mbt/tree/d9703e5e78831dc100d375e6616d7b6baf089b76/editor)
under the upstream [MIT license](LICENSE). The release archive checksum is
`b73623a7e693a8d6c3df611b2525868ed222c7ce117355fb4ddbec982219ff11`.

The JS workspaces select the source packages needed by the source view,
its headless tests and the standard stylesheet. Package files target JS.
Upstream demos, build tools, other targets, generated interfaces, themes,
unrelated add-ons and test suites are omitted. The separate portable
language package comes from the registry. The [Typst grammar](https://github.com/bobzhang/codemirror.mbt/tree/02de56bf659b85909b6308a8be75d9881e974e27/portable/syntax/typst)
was added upstream after that release. Its two implementation files
are included under `modes/typst` with the same license.

The local change in [model/chunk.mbt](model/chunk.mbt) skips compaction
of empty internal nodes after a large deletion. The parent unlinks each
empty node. Release 0.4.0 indexed child zero after removing every child.
The regression test in [source_syntax](../../ui/desk-web/source_syntax/editor_wbtest.mbt)
exercises range deletion, undo and redo on a 5,000-line file.

When an upstream release fixes this deletion and ships the Typst grammar,
use that release in both UI workspaces, switch the stylesheet import,
use the upstream syntax registry directly and drop this directory.
