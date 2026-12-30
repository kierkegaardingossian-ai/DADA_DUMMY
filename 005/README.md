# phake DUMMY v0.05 — Polyphonic unFormation

A static, hand-editable alpha doorway. No framework, build step, analytics,
backend, accounts, API keys or remote preference storage.

## Install / upgrade

Copy the files in this folder into your existing DUMMY deployment. **Keep your
existing data directory and alternate instruction files.** This package includes
a small new `data/demo.txt`, not the complete existing GitHub exercise archive.
The default slug and default instruction filename remain `defenestration_cat`
and `instructions_1.txt`, respectively, as supplied in v0.04.

All application assets and source bases are relative to their own directory.
They work in a site subdirectory without hardcoded hostnames. For example, if
the doorway is at `https://example.org/dummy/index.html`, its default instruction
source is `https://example.org/dummy/instructions_1.txt`. The outgoing AI prompt
must contain absolute, publicly accessible source URLs. For GitHub Pages, put
the files in the published directory. If your data are still on GitHub Raw,
you can instead set either source base to that absolute URL (see HAND-EDITING).

For a local UI test, serve this folder using `python3 -m http.server 8000` and
visit `http://localhost:8000/?slug=demo`. A remote AI cannot retrieve localhost
or local file URLs. Do not expect a real odyssey from such a test; host the
files publicly first. Opening HTML via file:// may block fetch or storage.

## Links

| Parameter | Meaning |
| --- | --- |
| slug | Exercise ID and default single data filename stem |
| i | Alternate instruction filename stem; omitted/empty uses instructions_1.txt |
| g=1 | Quiet loading screen, then same-tab redirect on success |
| instructions | Additional reader request, up to 1,000 characters |
| t | Ordered dot-separated data filename stems; replaces the single slug source; up to eight |
| e | Entry point (context only, up to 160 characters) |
| lvl | Per-launch grade 5–12, undergraduate, graduate or specialist |
| ln | Per-launch word target, 150–5000; rough range 2/3–4/3 of target |
| n=1 | Open in new tab (requires click); n=0 forces same tab |

Examples:

- `./index.html?slug=demo`
- `./index.html?slug=defenestration_cat&i=instructions_1&g=1`
- `./index.html?slug=demo&t=demo.other-text&e=solages&lvl=9&ln=900`

The last example requires `data/other-text.txt`. With multiple texts, slug is
the stable exercise ID; if absent, the first t stem becomes the ID. Data are
included as URLs in exact order; no text is embedded. URL overrides are scoped
to that launch and do not alter stored reader preferences.

The existing experimental Claude launch remains selectable. The provider list
is now centralized in preferences.js; remove its Claude entry to disable it.
The receiving AI may not accept or prefill the q parameter or retrieve the files.
The prompt is inspectable and copyable. Perplexity is not included yet; verify
its prompt-link behavior before enabling another provider.

## Local preferences and voluntary friction

Existing v0.04 settings are read from the same localStorage key. The two length
sliders preserve the existing four word-range choices and add an expansive fifth
choice. Existential punch is separate from insult and Woodshed permissions.
Adaptive A/B/C is the default level of encounter, punch defaults to 5/10, and
new-tab mode defaults off. The reader's prior opt-in settings are retained.
Review them before using g=1 on a shared computer; preferences are not parental
controls.

Exercise rules live in exercises.js. No rules are enabled by default. An
exercise may list prerequisites and/or a ponderDays delay. Missing prerequisites
are linked; delay starts on the first eligible visit after prerequisites. Gates
apply to the exercise slug and any listed text slugs. The launch attempt records
only the exercise slug (not each constituent text). This is deliberately
non-strict local friction, not evidence of completion, consent or learning.
Clearing local records resets the gates. Storage is scoped to browser origin and
profile; moving hosts does not transfer settings or records.

If g=1 and new-tab mode are both selected, the doorway appears after checking
the files and requires a click (automatic pop-ups are often blocked). When a
source fails, its URL/status is displayed. Returning from settings retains the
doorway's full query string; g=1 will launch upon return if all gates pass.

## Limits

The browser checks the files, but the AI retrieves them separately. It might
fail or retrieve only part of them; the prompt requests honest disclosure.
The 5000-character encoded URL budget is experimental, not an official limit.
A longer prompt remains copyable. The program never embeds entire source texts.
Public source URLs are not private or IP protection. Preferences and query
overrides go to the AI provider, and may appear in browser history.
Do not place confidential material in the public files or launch URL.

The general instructions include a source-image retrieval discipline and a
provisional cycling-exercise convention; those are AI instructions, not image
viewing or randomization implemented by the doorway itself.

## Optional developer test

With Node.js installed, run `node tests/smoke.cjs`. This dependency-free test
simulates a small DOM, storage, fetch and navigation; it does not contact any AI
provider. It covers link composition, relative paths, settings migration,
validation, local gates, and launch behavior. It is not a real browser test.
