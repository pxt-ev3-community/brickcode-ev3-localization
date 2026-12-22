# BrickCode EV3 Localization

Localization source files and community translations for [BrickCode (MakeCode for LEGO® MINDSTORMS® Education EV3)](https://github.com/pxt-ev3-community/pxt-ev3).

Translations are managed on Crowdin: [https://crowdin.com/project/brickcode](https://crowdin.com/project/brickcode)

---

## Architecture

1. **Unified directory structure:**
   * All languages, including English (`en`), are stored symmetrically under `translations/`.
   * **`translations/en/ev3/`** — English source files for translation (`Source` in Crowdin).
   * **`translations/<locale>/ev3/`** — Translated files per language (`de`, `fi`, `fr`, `ja`, `ru`, `zh-CN`, etc.).
2. **Target-only translations:**
   * Only **BrickCode / EV3 target** string files are managed in this Crowdin project (34 files, 1,712 keys: `target-strings.json`, `sim-strings.json`, and bundled library `*-strings.json` / `*-jsdoc-strings.json` files).
   * MakeCode core UI strings (`strings.json`, `webstrings.json`, `skillmap-strings.json`) are **not** stored here — they are fetched automatically from upstream MakeCode during compilation.

---

## Repository Structure

```text
brickcode-ev3-localization/
├── translations/                   # Language directories
│   ├── en/ev3/                     # English source files (34 files)
│   │   ├── target-strings.json     # Custom EV3 editor UI strings
│   │   ├── sim-strings.json        # Simulator strings
│   │   ├── base-strings.json       # Base library block labels
│   │   ├── base-jsdoc-strings.json # Base library block tooltips / docs
│   │   └── ...                     # Motor, sensor, screen, and storage libraries
│   │
│   ├── de/ev3/                     # German
│   ├── fi/ev3/                     # Finnish
│   ├── fr/ev3/                     # French
│   ├── ja/ev3/                     # Japanese
│   ├── ru/ev3/                     # Russian
│   └── zh-CN/ev3/                  # Chinese Simplified
│
├── locales/                        # Generated locally (.gitignore) for staticpkg builds
├── crowdin.yml                     # Crowdin CLI / GitHub integration configuration
├── loc-tools.js                    # Localization export, sync, and build utility
├── LICENSE
└── README.md
```

---

## Crowdin Integration

### GitHub Integration (Recommended)
1. In the [BrickCode Crowdin project](https://crowdin.com/project/brickcode), connect **Integrations → GitHub** to `pxt-ev3-community/brickcode-ev3-localization` (`main` branch).
2. [`crowdin.yml`](crowdin.yml) maps:
   * Source files: `/translations/en/ev3/*.json` → `/ev3/%original_file_name%` on Crowdin
   * Translations: `/translations/%locale%/ev3/%original_file_name%`

### CLI / API Sync (`loc-tools.js`)

```powershell
# Show target translation coverage
node loc-tools.js status

# Re-export latest English EV3 source strings from ../pxt-ev3
node loc-tools.js export

# Push sources and existing translations to Crowdin (requires CROWDIN_PERSONAL_TOKEN)
node loc-tools.js crowdin-push

# Check translation progress on Crowdin
node loc-tools.js crowdin-status

# Download official EV3 target translations from MakeCode API (e.g. it, es-ES)
node loc-tools.js download it es-ES

# Compile target translations + fetch upstream MakeCode core strings into ./locales
node loc-tools.js compile

# Force refresh cached upstream MakeCode core translations
node loc-tools.js compile --refresh-core

# Copy compiled locales into ../pxt-ev3/sim/public/locales for local pxt serve
node loc-tools.js compile --to-sim
```

---

## Using with BrickCode Build

From `pxt-ev3`:

```powershell
npx pxt staticpkg --locs --locs-src ../brickcode-ev3-localization/locales
```
