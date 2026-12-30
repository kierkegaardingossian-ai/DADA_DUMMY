"use strict";

// Shared browser-local preferences. Keep this file beside both HTML pages.
// The v0.04 storage key is intentionally retained for existing readers.
const SETTINGS_KEY = "phakeDummySettingsV2";
const LAUNCH_HISTORY_KEY = "phakeDummyLaunchHistoryV1";
const PONDER_KEY = "phakeDummyPonderV1";

// Add or remove experimental launch destinations here; no API keys are used.
const PROVIDERS = {
    chatgpt: { name: "ChatGPT", url: "https://chatgpt.com/", experimental: false },
    claude: { name: "Claude", url: "https://claude.ai/new", experimental: true }
};

const LENGTHS = {
    brief: "150–300",
    standard: "350–650",
    substantial: "700–1100",
    extended: "1200–1800",
    expansive: "2000–3000"
};

const DEFAULTS = {
    provider: "chatgpt",
    openingLength: "substantial",
    followupLength: "standard",
    grade: "12",
    granularity: "moderate",
    art: "occasional",
    ai: "mixed",
    stretch: false,
    punch: 5,
    encounter: "adaptive",
    newTab: false,
    insultsEnabled: false,
    bite: 7,
    terms: [],
    woodshedEnabled: false,
    woodshedMethod: "elenchus",
    woodshedIntensity: 3,
    woodshedHumor: false
};

const ENCOUNTERS = {
    adaptive: "Use the three encounter levels as appropriate; distinguish explanation, scaffolding and prerequisites.",
    A: "A — Orientation: explain concepts accessibly and show practical implications.",
    B: "B — Intellectual scaffolding: identify relevant texts, thinkers, distinctions and historical developments.",
    C: "C — Formational prerequisites: identify where sustained reading, exercises, experience or changed habits are necessary; do not pretend a summary supplies them."
};

function allowed(value, options, fallback) {
    return options.includes(value) ? value : fallback;
}

function boundedInteger(value, minimum, maximum, fallback) {
    if (value === "" || value === null || value === undefined) return fallback;
    const n = Number(value);
    return Number.isFinite(n)
        ? Math.max(minimum, Math.min(maximum, Math.round(n)))
        : fallback;
}

function normalizeSettings(raw = {}) {
    raw = raw && typeof raw === "object" ? raw : {};
    const settings = { ...DEFAULTS };
    settings.provider = allowed(raw.provider, Object.keys(PROVIDERS), DEFAULTS.provider);
    settings.openingLength = allowed(raw.openingLength, Object.keys(LENGTHS), DEFAULTS.openingLength);
    settings.followupLength = allowed(raw.followupLength, Object.keys(LENGTHS), DEFAULTS.followupLength);
    settings.grade = allowed(String(raw.grade), ["5","6","7","8","9","10","11","12","undergraduate","graduate","specialist"], DEFAULTS.grade);
    settings.granularity = allowed(raw.granularity, ["light","moderate","deep"], DEFAULTS.granularity);
    settings.art = allowed(raw.art, ["rare","occasional","frequent"], DEFAULTS.art);
    settings.ai = allowed(raw.ai, ["mixed","chatgpt","gemini","claude"], DEFAULTS.ai);
    settings.encounter = allowed(raw.encounter, Object.keys(ENCOUNTERS), DEFAULTS.encounter);
    settings.woodshedMethod = allowed(raw.woodshedMethod, ["elenchus","disputation","reductio","adversarial"], DEFAULTS.woodshedMethod);
    settings.punch = boundedInteger(raw.punch, 1, 10, DEFAULTS.punch);
    settings.bite = boundedInteger(raw.bite, 1, 10, DEFAULTS.bite);
    settings.woodshedIntensity = boundedInteger(raw.woodshedIntensity, 1, 5, DEFAULTS.woodshedIntensity);
    for (const name of ["stretch", "newTab", "insultsEnabled", "woodshedEnabled", "woodshedHumor"]) {
        settings[name] = raw[name] === true;
    }
    settings.terms = Array.isArray(raw.terms)
        ? ["putz", "shmuck", "jackass"].filter(term => raw.terms.includes(term))
        : [];
    return settings;
}

function readSettings() {
    try {
        return normalizeSettings(JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}"));
    } catch {
        return normalizeSettings();
    }
}
