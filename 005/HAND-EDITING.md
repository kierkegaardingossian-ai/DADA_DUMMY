# Hand-editing the doorway

Open index.html in any text editor. Find EDITORIAL COCKPIT near the start
of its inline script. Edit the INTERFACE values, DEFAULT_SLUG, DEFAULT_INSTRUCTIONS,
or the two source base URLs. Keep quote marks, commas and trailing directory
slashes. Routine edits need no changes below APPLICATION MACHINERY.

All CSS remains in style.css, except the small direct-launch overlay style
in index.html. The source is deliberately unminified.

## Where the other choices live

- preferences.js: defaults, length names/ranges, provider destinations, normalized
  browser-local preferences and three levels of encounter.
- settings.html: form labels, explanatory text and the existing Fifth Grade Level
  song URL. Edit the visible choices here alongside their accepted values in
  preferences.js. The provider options and slider word ranges are generated from
  preferences.js.
- exercises.js: optional local sequencing and ponder delays. The commented
  example shows the syntax. Use stable IDs that correspond to link slugs, and
  avoid circular requirements. Nothing is enabled until you add a rule.
- instructions_1.txt: the general intellectual and methodological instructions.
  Alternate instruction files can be chosen with i=filename_without_txt.
- data/: individual exercise files, UTF-8 plain text.

## Relative versus remote sources

Default (portable):

    const INSTRUCTIONS_BASE_URL = new URL("./", window.location.href);
    const DATA_BASE_URL = new URL("./data/", window.location.href);

Optional GitHub Raw deployment (if you want to retain your original source host):

    const INSTRUCTIONS_BASE_URL = new URL("https://raw.githubusercontent.com/kierkegaardingossian-ai/DADA_DUMMY/refs/heads/main/");
    const DATA_BASE_URL = new URL("https://raw.githubusercontent.com/kierkegaardingossian-ai/DADA_DUMMY/refs/heads/main/data/");

These absolute overrides are optional. Cross-origin browser fetches require
appropriate CORS permission. Source retrieval by the receiving AI is separate.

## Sibling readers

A future spectral-document reader can reuse this small architecture independently:
an editorial cockpit, a plain-text source base, shared local settings logic, and
its own instructions. For genuinely private local documents, don't assume that a
remote AI can access relative URLs or that URL-based prompts protect privacy.
That reader will need an explicit local-file sharing workflow and its own storage
namespace, not remote calls back to its author.
