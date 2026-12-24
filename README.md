# BrickCode EV3 Localization

Localization source files, documentation/tutorials, and community translations for [BrickCode EV3 (MakeCode for LEGO® MINDSTORMS® Education EV3)](https://github.com/pxt-ev3-community/pxt-ev3).

Translations are managed on Crowdin: [https://crowdin.com/project/brickcode](https://crowdin.com/project/brickcode)

---

## Architecture

1. **Unified directory structure:**
   * All languages, including English (`en`), are stored symmetrically under `translations/`.
   * **`translations/en/ev3/`** — English source files for translation (`Source` in Crowdin).
   * **`translations/<locale>/ev3/`** — Translated files per language (`de`, `fi`, `fr`, `ja`, `ru`, `zh-CN`, etc.).
2. **Target-only translations:**
   * Only **BrickCode / EV3 target** resources are managed in this Crowdin project:
     * **34 JSON string files** (1,712 keys): `target-strings.json`, `sim-strings.json`, and bundled library `*-strings.json` / `*-jsdoc-strings.json` files.
     * **287 Markdown files**: tutorials, projects, lessons (`docs/**/*.md`), and block API reference (`libs/*/docs/**/*.md`).
   * MakeCode core UI strings (`strings.json`, `webstrings.json`, `skillmap-strings.json`) are **not** stored here — they are fetched automatically from upstream MakeCode during compilation.

---

## Repository Structure

```text
brickcode-ev3-localization/
├── translations/                   # Language directories
│   ├── en/ev3/                     # English source files
│   │   ├── *.json                  # 34 EV3 target & library string files
│   │   ├── docs/                   # Tutorials, lessons, and EV3 docs (.md)
│   │   └── libs/*/docs/            # Block API reference docs (.md)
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

### Direct Sync via GitHub Action (Recommended, No PRs)
This repository includes [`.github/workflows/crowdin-sync.yml`](.github/workflows/crowdin-sync.yml) using `crowdin/github-action@v3` with `create_pull_request: false`, syncing English sources to Crowdin and committing approved translations directly to `main`.

To enable it, add the following repository secrets in GitHub (**Settings → Secrets and variables → Actions**):
* `CROWDIN_PROJECT_ID` (`962343`)
* `CROWDIN_PERSONAL_TOKEN` (Crowdin Personal Access Token with Projects / Files / Translations permissions)

[`crowdin.yml`](crowdin.yml) maps:
* JSON strings: `/translations/en/ev3/*.json` → `/ev3/%original_file_name%`
* Markdown docs: `/translations/en/ev3/**/*.md` → `/ev3/**/%original_file_name%`
* Translations: `/translations/%locale%/ev3/...`

### CLI / API Sync (`loc-tools.js`)

```powershell
# Show target translation coverage (JSON strings & Markdown docs)
node loc-tools.js status

# Re-export latest English EV3 source strings & docs from ../pxt-ev3
# Automatically preserves translated codecard fields when URLs/cards change
# (--prune also detects renamed .md files and cleans removed paths)
node loc-tools.js export [--prune]
# (optional flags: --strings-only, --docs-only)

# Push sources and existing translations to Crowdin (requires CROWDIN_PERSONAL_TOKEN)
node loc-tools.js crowdin-push
# (optional flags: --strings-only, --docs-only, --skip-existing-sources)

# Check translation progress on Crowdin
node loc-tools.js crowdin-status

# Download official EV3 target translations from MakeCode API (e.g. it, es-ES)
node loc-tools.js download it es-ES

# Fetch upstream MakeCode core strings (strings.json, webstrings.json, skillmap-strings.json)
# into ./translations/<lang>/ for `pxt staticpkg --locs-src`
node loc-tools.js fetch-core
# (or into a custom directory: node loc-tools.js fetch-core --out ../pxt-ev3/translations)

# Compile target translations + fetch upstream MakeCode core strings into ./locales
node loc-tools.js compile

# Force refresh cached upstream MakeCode core translations
node loc-tools.js compile --refresh-core

# Copy compiled locales into ../pxt-ev3/sim/public/locales for local pxt serve
node loc-tools.js compile --to-sim
```

---

## Using with BrickCode Build

From `pxt-ev3` (after running `node ../brickcode-ev3-localization/loc-tools.js fetch-core`):

```powershell
npx pxt staticpkg --locs --locs-src ../brickcode-ev3-localization/translations
```
