# Nine design skills on one MoonFlow run

**Impeccable wins for MoonDesk.** Its recovery panel leads at both widths, the saved inputs sit directly below it on desktop, and the step list stays visible beside it. Jakub's version makes the retry even easier to reach and gives the rows the quietest treatment. Its borderless results list looked less clearly actionable than Impeccable’s separate results panel.

## Test brief

Start with the MoonFlow run detail in `ui/rabbita-desk/main/moonflow_views.mbt`. A research brief fails during rendering after two steps have saved evidence. Find the failure, recover the draft, approve it and inspect the exported Markdown. The screen must also handle a run that is loading, empty or unavailable.

The baseline is an adapted prototype of that part of MoonFlow. All variants start from the same HTML/CSS/JS fixture, the same sample run, and the same actions. Layout, emphasis and interactions vary by pass. One Codex session implemented and judged the passes in the supplied order. This is a hands-on comparison of the resulting prototypes, with a subjective score and one measured layout result. It does not measure independent agent performance, runtime latency or full guideline compliance. The app’s production code and packaged app are outside the prototype.

## Results

Scores weight finding and recovering the problem (35), task context and density (25), narrow-screen use and interaction (25), and fit with MoonDesk (15). The Retry column is the measured bottom edge of the button from the top of the narrow run preview. Lower is earlier. A nominal 390 px preview has 388 px of document width inside its border.

| Rank | Skill | Score breakdown | Total | Retry at narrow width | What the pass showed |
| ---: | --- | :--- | ---: | ---: | --- |
| 1 | Impeccable | 34 + 24 + 22 + 14 | **94** | 366 px | Retry, preserved sources and the step list read as one task. Controls and diagnostics stay in disclosures. |
| 2 | Jakub’s Interface Skills | 33 + 22 + 24 + 13 | **92** | **353 px** | Best narrow position and cleanest rows. Saved files look a little too much like ordinary text. |
| 3 | Anthropic Frontend Design | 32 + 22 + 22 + 12 | **88** | 373 px | The incident-report composition gives the screen a clear identity and emphasizes the failure. The taller heading uses more desktop space. |
| 4 | UI/UX Pro Max | 28 + 24 + 20 + 14 | **86** | 672 px | A compact Swiss-style ledger with readable states and durations. The queue precedes recovery in the narrow layout. |
| 5 | Hallmark | 29 + 23 + 19 + 13 | **84** | 693 px | The Grid theme makes a distinct execution ledger. Its blue tab strip competes with Retry. |
| 6 | Emil Design Engineering | 28 + 21 + 22 + 12 | **83** | 681 px | Best press and reveal behavior. The overall reading order stays close to the baseline. |
| 7 | Vercel Web Design Guidelines | 27 + 20 + 23 + 12 | **82** | 686 px | Large hit areas and visible focus make a strong review pass. The layout still asks users to pass the step list first on narrow screens. |
| 8 | UI Skills | 27 + 21 + 20 + 13 | **81** | 663 px | The most economical cleanup of the existing list-first structure. The action hierarchy changes little. |
| 9 | Taste Skill | 26 + 21 + 18 + 11 | **76** | 694 px | The forest palette and integrated console stand out. Its stronger visual treatment suits a demo better than this MoonDesk work surface. |
| — | Baseline reference | — | — | 696 px | Standard list-first composition. |

## What each pass used

1. **Frontend Design** used a concrete incident-report direction, Avenir Next as the display preference, and sequence numbers that refer to real steps. [Anthropic source at c82f95b](https://github.com/anthropics/skills/blob/c82f95b/skills/frontend-design/SKILL.md)
2. **UI/UX Pro Max** ran the local design-system query with density 8. The pass kept the Swiss style, cool neutrals and navy palette. Its Enterprise Gateway suggestion was for a marketing site, so the prototype kept MoonFlow’s run structure. The font stack requests Fira with local fallbacks. [Upstream project](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
3. **Taste** ran the palette/type dealer at 952435f. It returned Forest and lime with Instrument Sans and DM Mono. The pass applied its console, equal edges and action-led reveal. Marketing sections and the full site gates were outside the prototype. [Taste source](https://github.com/Leonxlnx/taste-skill/blob/952435f/skills/taste-skill/SKILL.md)
4. **Impeccable** used the Operate, layout, clarity and craft rules from 9196bd7. This was a direct pass against MoonDesk source, incumbent tokens and the rendered prototype. I used the browser for verification. The Impeccable launcher and detector were outside this trial. [Impeccable source](https://github.com/pbakaus/impeccable/blob/9196bd7/plugin/skills/impeccable/SKILL.md)
5. **Hallmark** used its Grid theme and app-screen branch from 04977e1. The execution ledger is the main visual. This rendition applies the written app guidance. Its native render gate did not supply the browser measurements. [Hallmark source](https://github.com/Nutlope/hallmark/blob/04977e1/skills/hallmark/SKILL.md)
6. **Emil** used immediate keyboard navigation, 0.97 press feedback, a 160 ms pointer-led result reveal and reduced-motion handling. [Emil source at f2a50de](https://github.com/emilkowalski/skills/blob/f2a50de/skills/emil-design-eng/SKILL.md)
7. **Vercel** used the bundled rules from 5a37a63. The working variant implements findings from the baseline review. [Vercel source](https://github.com/vercel-labs/agent-skills/blob/5a37a63/skills/web-design-guidelines/SKILL.md)
8. **Jakub** used the collection’s layout, accessibility, type and surface rules. Step reading order follows the layout, grouping supplies separation, and the nested 6 px incident surface uses a 19 px outer radius with its inset and border. [Jakub’s Better UI source at 1029583](https://github.com/jakubkrehel/skills/blob/1029583/skills/better-ui/SKILL.md)
9. **UI Skills** used Ibelick’s Baseline UI, as referenced by the official registry. It retained the existing icon vocabulary and native primitives and sharpened the hierarchy, compact spacing and inline error. [Baseline UI source](https://github.com/ibelick/skills/blob/main/skills/baseline-ui/SKILL.md)

The screenshots use locally available fonts with system fallbacks for named families that are absent. No star count contributed to the verdict.

## Interaction evidence

All nine variants completed Retry → Approve → open `daily-research-brief.md` in the browser. Impeccable additionally completed keyboard retry, preserved the opened source across Refresh, and recovered each of the three alternate scenarios. The 10 layouts, including the baseline, measured zero document-level horizontal overflow at desktop and narrow widths. See [raw measurements](measurements.json) and [browser comparison](comparison.png). Each option also has a PNG alongside this report.

Emil’s interaction review:

| Before | After | Why |
| --- | --- | --- |
| Result text appears at once after a pointer click. | 160 ms from the leading edge of the result. | The change reads as an expansion of the selected file. |
| Buttons show hover only. | 0.97 press feedback using the skill’s ease-out. | The visual responds at pointer down. |
| The same result is sometimes opened via keyboard. | Keyboard selection and reduced-motion use immediate state changes. | Repeated actions respond without movement. |

Vercel’s baseline audit excerpts:

- `run.css:67` A 36 px refresh icon on desktop → 44 px in the Vercel pass.
- `run.css:111` A 38 px file row on desktop → 44 px in the Vercel pass.
- `run.css:105` Disclosure controls expanded from 32 px to 44 px.
- `run.js:34` and `run.js:41` Icon-only names and URL-backed selection are shared by the fixture and all passes. These are baseline strengths.

Run the gallery from the repository root with `python3 -m http.server 4396 --bind 127.0.0.1` and open `http://127.0.0.1:4396/docs/design/moonflow-skill-bakeoff-20261208/`.
