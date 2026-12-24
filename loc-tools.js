/**
 * BrickCode Localization Manager
 *
 * Target-only localization tool for BrickCode (EV3).
 * Handles both EV3 JSON string resources and Markdown documentation/tutorials.
 * Note: Core MakeCode strings (strings.json, webstrings.json) are NOT maintained in our Crowdin.
 * They are automatically fetched from upstream MakeCode upon compilation.
 *
 * Commands:
 *   node loc-tools.js status [--strings-only|--docs-only]
 *   node loc-tools.js export [--strings-only|--docs-only] [--prune]
 *   node loc-tools.js download [langs...] [--strings-only|--docs-only]
 *   node loc-tools.js fetch-core [langs...] [--out <translationsDir>] [--refresh-core]
 *   node loc-tools.js crowdin-push [langs...] [--strings-only|--docs-only] [--skip-existing-sources]
 *   node loc-tools.js crowdin-pre-sync
 *   node loc-tools.js crowdin-post-sync
 *   node loc-tools.js crowdin-status
 *   node loc-tools.js compile [--to-sim] [--refresh-core]
 */

const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const https = require('https');

const locRepoDir = __dirname;
const ev3Dir = [
    process.env.EV3_DIR,
    path.resolve(locRepoDir, '../pxt-ev3'),
    path.resolve(locRepoDir, '..'),
    process.cwd()
].find(dir => dir && fs.existsSync(path.join(dir, 'pxtarget.json'))) || path.resolve(locRepoDir, '../pxt-ev3');
const pxtDir = path.resolve(locRepoDir, '../pxt');
const cacheDir = path.join(locRepoDir, '.cache');

function getEv3TargetInfo() {
    const pxtargetFile = path.join(ev3Dir, 'pxtarget.json');
    if (!fs.existsSync(pxtargetFile)) {
        throw new Error(`pxtarget.json not found at ${pxtargetFile}`);
    }
    return JSON.parse(fs.readFileSync(pxtargetFile, 'utf8'));
}

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function sortJson(obj) {
    const sorted = {};
    Object.keys(obj).sort().forEach(k => {
        sorted[k] = obj[k];
    });
    return sorted;
}

function normalizeNewlines(text) {
    return text.replace(/\r\n/g, '\n').trim();
}

async function runPool(items, concurrency, worker) {
    let index = 0;
    const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
        while (index < items.length) {
            const current = items[index++];
            await worker(current);
        }
    });
    await Promise.all(workers);
}

/**
 * Returns ONLY JSON string files that belong to EV3 target (no pxt-core files).
 */
function getTargetStringFiles() {
    const pxtarget = getEv3TargetInfo();
    const targetId = pxtarget.id || 'ev3';
    const list = [];

    ['built/target-strings.json', 'built/sim-strings.json'].forEach(f => {
        const fullPath = path.join(ev3Dir, f);
        if (fs.existsSync(fullPath)) {
            list.push({
                kind: 'json',
                crowdinRelPath: path.join(targetId, path.basename(f)).replace(/\\/g, '/'),
                relUnderEv3: path.basename(f),
                sourcePath: fullPath,
                fileName: path.basename(f)
            });
        }
    });

    (pxtarget.bundleddirs || []).forEach(dir => {
        const locdir = path.join(ev3Dir, dir, '_locales');
        if (fs.existsSync(locdir)) {
            fs.readdirSync(locdir).filter(f => /\.json$/i.test(f)).forEach(f => {
                const fullPath = path.join(locdir, f);
                list.push({
                    kind: 'json',
                    crowdinRelPath: path.join(targetId, f).replace(/\\/g, '/'),
                    relUnderEv3: f,
                    sourcePath: fullPath,
                    fileName: f
                });
            });
        }
    });

    return list;
}

/**
 * Returns Markdown doc/tutorial files under pxt-ev3/docs and bundleddirs docs folders
 */
function getTargetDocFiles() {
    const pxtarget = getEv3TargetInfo();
    const targetId = pxtarget.id || 'ev3';
    const list = [];

    function walkDocs(absDir, relBase) {
        if (!fs.existsSync(absDir)) return;
        if (fs.existsSync(path.join(absDir, '.crowdinignore'))) return;

        for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
            const fullPath = path.join(absDir, entry.name);
            const relPath = path.join(relBase, entry.name).replace(/\\/g, '/');
            if (entry.isDirectory()) {
                if (entry.name === '_locales') continue;
                walkDocs(fullPath, relPath);
            } else if (entry.name.endsWith('.md')) {
                const content = fs.readFileSync(fullPath, 'utf8');
                if (content.trim()) {
                    list.push({
                        kind: 'md',
                        crowdinRelPath: `${targetId}/${relPath}`,
                        relUnderEv3: relPath,
                        sourcePath: fullPath,
                        fileName: entry.name
                    });
                }
            }
        }
    }

    walkDocs(path.join(ev3Dir, 'docs'), 'docs');
    for (const dir of pxtarget.bundleddirs || []) {
        const docDir = path.join(ev3Dir, dir, 'docs');
        if (fs.existsSync(docDir)) {
            walkDocs(docDir, `${dir}/docs`.replace(/\\/g, '/'));
        }
    }

    return list.sort((a, b) => a.relUnderEv3.localeCompare(b.relUnderEv3));
}

function getSelectedFiles(flags) {
    const stringsOnly = flags.includes('--strings-only');
    const docsOnly = flags.includes('--docs-only');
    const list = [];
    if (!docsOnly) list.push(...getTargetStringFiles());
    if (!stringsOnly) list.push(...getTargetDocFiles());
    return list;
}

function parseCodecardBlocks(md) {
    const blocks = [];
    const re = /```codecard\r?\n([\s\S]*?)\r?\n```/g;
    let m;
    while ((m = re.exec(md)) !== null) {
        try {
            const cards = JSON.parse(m[1]);
            if (Array.isArray(cards)) {
                blocks.push({ full: m[0], cards, normalized: JSON.stringify(cards) });
            }
        } catch (e) {
            return null;
        }
    }
    return blocks;
}

function getCodecardSlug(url) {
    if (!url || typeof url !== 'string') return '';
    const clean = url.split('?')[0].split('#')[0].replace(/\/+$/, '');
    const parts = clean.split('/').filter(Boolean);
    return parts.length ? parts[parts.length - 1] : '';
}

function buildCodecardLookup(oldEnBlocks, oldLangBlocks) {
    const enFlat = oldEnBlocks.flatMap(b => b.cards);
    const langFlat = oldLangBlocks.flatMap(b => b.cards);
    const byExactUrl = new Map();
    const bySlug = new Map();
    const slugCounts = new Map();
    const byLowerName = new Map();
    const nameCounts = new Map();

    for (let i = 0; i < enFlat.length && i < langFlat.length; i++) {
        const pair = { en: enFlat[i], tr: langFlat[i] };
        if (enFlat[i].url) byExactUrl.set(enFlat[i].url, pair);
        const slug = getCodecardSlug(enFlat[i].url);
        if (slug) {
            slugCounts.set(slug, (slugCounts.get(slug) || 0) + 1);
            bySlug.set(slug, pair);
        }
        if (enFlat[i].name) {
            const ln = enFlat[i].name.toLowerCase();
            nameCounts.set(ln, (nameCounts.get(ln) || 0) + 1);
            byLowerName.set(ln, pair);
        }
    }

    return {
        find(card) {
            if (card.url && byExactUrl.has(card.url)) return byExactUrl.get(card.url);
            const slug = getCodecardSlug(card.url);
            if (slug && slugCounts.get(slug) === 1) return bySlug.get(slug);
            if (card.name) {
                const ln = card.name.toLowerCase();
                if (nameCounts.get(ln) === 1) return byLowerName.get(ln);
            }
            return null;
        }
    };
}

function formatCodecardBlock(cards, sampleRaw) {
    const indentMatch = sampleRaw.match(/\{\r?\n( +)"/);
    const indent = indentMatch ? indentMatch[1].length : 4;
    return '```codecard\n' + JSON.stringify(cards, null, indent) + '\n```';
}

function getTargetLangDirs() {
    const transDir = path.join(locRepoDir, 'translations');
    if (!fs.existsSync(transDir)) return [];
    return fs.readdirSync(transDir).filter(item =>
        item !== 'en' && fs.statSync(path.join(transDir, item)).isDirectory()
    );
}

/**
 * When a codecard block in an English .md file changes (e.g. a url/imageUrl/new card is added),
 * Crowdin treats the whole fenced block as one string and resets translations.
 * Preserve translated name/description/label fields across locales whenever English text stayed identical.
 */
function preserveCodecardTranslations(oldEnRaw, newEnRaw, crowdinRelPath) {
    if (!oldEnRaw || !newEnRaw.includes('```codecard')) return 0;
    const oldEnBlocks = parseCodecardBlocks(oldEnRaw);
    const newEnBlocks = parseCodecardBlocks(newEnRaw);
    if (!oldEnBlocks || !newEnBlocks || newEnBlocks.length === 0) return 0;

    const sameBlocks = oldEnBlocks.length === newEnBlocks.length
        && oldEnBlocks.every((b, i) => b.normalized === newEnBlocks[i].normalized);
    if (sameBlocks) return 0;

    let restoredFiles = 0;
    for (const lang of getTargetLangDirs()) {
        const langPath = path.join(locRepoDir, 'translations', lang, crowdinRelPath);
        if (!fs.existsSync(langPath)) continue;

        let curLangRaw = fs.readFileSync(langPath, 'utf8');
        const curLangBlocks = parseCodecardBlocks(curLangRaw);
        if (!curLangBlocks || curLangBlocks.length !== newEnBlocks.length) continue;

        const lookup = buildCodecardLookup(oldEnBlocks, curLangBlocks);
        let changed = 0;

        for (let bi = 0; bi < newEnBlocks.length; bi++) {
            const newCards = newEnBlocks[bi].cards.map(card => {
                const cloned = JSON.parse(JSON.stringify(card));
                const hit = lookup.find(card);
                if (!hit) return cloned;

                if (hit.tr.name && hit.tr.name !== hit.en.name
                    && card.name && hit.en.name && card.name.toLowerCase() === hit.en.name.toLowerCase()) {
                    cloned.name = hit.tr.name;
                }
                if (card.description && hit.en.description && card.description === hit.en.description
                    && hit.tr.description && hit.tr.description !== hit.en.description) {
                    cloned.description = hit.tr.description;
                }
                if (card.label && hit.en.label && card.label === hit.en.label
                    && hit.tr.label && hit.tr.label !== hit.en.label) {
                    cloned.label = hit.tr.label;
                }
                return cloned;
            });

            const nextNormalized = JSON.stringify(newCards);
            // Skip blocks that still equal English (nothing translated yet) or didn't change
            if (nextNormalized !== newEnBlocks[bi].normalized && nextNormalized !== curLangBlocks[bi].normalized) {
                const formatted = formatCodecardBlock(newCards, newEnBlocks[bi].full);
                curLangRaw = curLangRaw.replace(curLangBlocks[bi].full, () => formatted);
                changed++;
            }
        }

        if (changed > 0) {
            fs.writeFileSync(langPath, curLangRaw, 'utf8');
            restoredFiles++;
            console.log(`  [PRESERVE] ${lang}/${crowdinRelPath} (${changed} codecard block(s))`);
        }
    }
    return restoredFiles;
}

function lineSimilarity(aText, bText) {
    const toLines = t => new Set(t.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0));
    const a = toLines(aText);
    const b = toLines(bText);
    if (a.size === 0 || b.size === 0) return 0;
    let shared = 0;
    for (const line of a) if (b.has(line)) shared++;
    return (2 * shared) / (a.size + b.size);
}

function removeEmptyParentDirs(filePath, stopDir) {
    let dir = path.dirname(filePath);
    const resolvedStop = path.resolve(stopDir);
    while (path.resolve(dir) !== resolvedStop && path.resolve(dir).startsWith(resolvedStop + path.sep)) {
        if (!fs.existsSync(dir) || fs.readdirSync(dir).length > 0) break;
        fs.rmdirSync(dir);
        dir = path.dirname(dir);
    }
}

/**
 * Export English EV3 target strings and docs from pxt-ev3 into ./translations/en/ev3
 */
function exportSources(flags = []) {
    const files = getSelectedFiles(flags);
    const prune = flags.includes('--prune');
    const stringsOnly = flags.includes('--strings-only');
    const docsOnly = flags.includes('--docs-only');
    const pxtarget = getEv3TargetInfo();
    const targetId = pxtarget.id || 'ev3';
    const enTargetDir = path.join(locRepoDir, 'translations', 'en', targetId);

    console.log(`\n=== Exporting English EV3 Sources from ${ev3Dir} -> ./translations/en/${targetId} ===`);
    let jsonKeys = 0;
    let jsonCount = 0;
    let mdCount = 0;
    let preservedCodecards = 0;

    // Snapshot previous English files before overwriting so renames & codecards can be preserved
    const prevEnMap = new Map();
    if (fs.existsSync(enTargetDir)) {
        for (const existing of walkLocalFiles(enTargetDir)) {
            if (stringsOnly && !existing.relPath.endsWith('.json')) continue;
            if (docsOnly && !existing.relPath.endsWith('.md')) continue;
            prevEnMap.set(`${targetId}/${existing.relPath}`, fs.readFileSync(existing.fullPath, 'utf8'));
        }
    }

    const nextCrowdinSet = new Set(files.map(f => f.crowdinRelPath));
    const oldEnForNewPath = new Map();

    if (prune && prevEnMap.size > 0) {
        const removedMd = [...prevEnMap.keys()].filter(k => k.endsWith('.md') && !nextCrowdinSet.has(k));
        const addedFiles = files.filter(f => f.kind === 'md' && !prevEnMap.has(f.crowdinRelPath));
        const candidates = [];

        for (const oldRel of removedMd) {
            const oldRaw = prevEnMap.get(oldRel);
            const oldBase = path.posix.basename(oldRel);
            for (const nf of addedFiles) {
                const newRaw = fs.readFileSync(nf.sourcePath, 'utf8');
                let score = lineSimilarity(oldRaw, newRaw);
                if (oldBase === nf.fileName) score = Math.max(score, 0.5) + 0.2;
                if (score >= 0.45) {
                    candidates.push({ oldRel, newRel: nf.crowdinRelPath, score, oldRaw });
                }
            }
        }

        candidates.sort((a, b) => b.score - a.score);
        const matchedOld = new Set();
        const matchedNew = new Set();

        for (const c of candidates) {
            if (matchedOld.has(c.oldRel) || matchedNew.has(c.newRel)) continue;
            matchedOld.add(c.oldRel);
            matchedNew.add(c.newRel);
            oldEnForNewPath.set(c.newRel, c.oldRaw);

            for (const lang of getTargetLangDirs()) {
                const oldLangPath = path.join(locRepoDir, 'translations', lang, c.oldRel);
                const newLangPath = path.join(locRepoDir, 'translations', lang, c.newRel);
                if (fs.existsSync(oldLangPath) && !fs.existsSync(newLangPath)) {
                    ensureDir(path.dirname(newLangPath));
                    fs.renameSync(oldLangPath, newLangPath);
                    removeEmptyParentDirs(oldLangPath, path.join(locRepoDir, 'translations', lang, targetId));
                }
            }
            console.log(`  [RENAME] ${c.oldRel} -> ${c.newRel}`);
        }

        for (const oldRel of prevEnMap.keys()) {
            if (nextCrowdinSet.has(oldRel)) continue;
            const oldEnPath = path.join(locRepoDir, 'translations', 'en', oldRel);
            if (fs.existsSync(oldEnPath)) {
                fs.unlinkSync(oldEnPath);
                removeEmptyParentDirs(oldEnPath, enTargetDir);
            }
            if (!matchedOld.has(oldRel)) {
                for (const lang of getTargetLangDirs()) {
                    const oldLangPath = path.join(locRepoDir, 'translations', lang, oldRel);
                    if (fs.existsSync(oldLangPath)) {
                        fs.unlinkSync(oldLangPath);
                        removeEmptyParentDirs(oldLangPath, path.join(locRepoDir, 'translations', lang, targetId));
                    }
                }
                console.log(`  [PRUNE] ${oldRel}`);
            }
        }
    }

    for (const f of files) {
        const outPath = path.join(locRepoDir, 'translations', 'en', f.crowdinRelPath);
        ensureDir(path.dirname(outPath));

        if (f.kind === 'json') {
            const data = JSON.parse(fs.readFileSync(f.sourcePath, 'utf8'));
            const sorted = sortJson(data);
            jsonKeys += Object.keys(sorted).length;
            jsonCount++;
            fs.writeFileSync(outPath, JSON.stringify(sorted, null, 2), 'utf8');
        } else {
            const raw = fs.readFileSync(f.sourcePath, 'utf8');
            const prevRaw = oldEnForNewPath.get(f.crowdinRelPath) || prevEnMap.get(f.crowdinRelPath);
            if (prevRaw) {
                preservedCodecards += preserveCodecardTranslations(prevRaw, raw, f.crowdinRelPath);
            }
            mdCount++;
            fs.writeFileSync(outPath, raw, 'utf8');
        }
    }

    console.log(`Exported ${jsonCount} JSON files (${jsonKeys} keys) and ${mdCount} Markdown doc files into ./translations/en/${targetId}${preservedCodecards ? ` (preserved codecard translations in ${preservedCodecards} locale file(s))` : ''}\n`);
}

/**
 * Helper to fetch translation (JSON or Markdown text) from MakeCode public API
 */
async function fetchTranslationFromApi(lang, filename, asJson = true) {
    const url = `https://makecode.com/api/translations?lang=${encodeURIComponent(lang)}&filename=${encodeURIComponent(filename)}&approved=true`;
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const res = await fetch(url);
            if (res.status === 404) {
                return { filename, success: false, empty: true };
            }
            if (!res.ok) {
                if (attempt < 3) {
                    await new Promise(r => setTimeout(r, 1000 * attempt));
                    continue;
                }
                return { filename, success: false, error: `HTTP ${res.status}` };
            }
            const text = await res.text();
            if (asJson) {
                const parsed = JSON.parse(text);
                return { filename, success: true, keys: Object.keys(parsed).length, data: parsed };
            } else {
                return { filename, success: true, text };
            }
        } catch (err) {
            if (attempt < 3) {
                await new Promise(r => setTimeout(r, 1000 * attempt));
                continue;
            }
            return { filename, success: false, error: err.message };
        }
    }
}

/**
 * Download EV3 target translations (JSON and/or Markdown docs) from MakeCode API
 */
async function downloadTranslations(languages = ['ru'], flags = []) {
    const files = getSelectedFiles(flags);

    for (const lang of languages) {
        if (lang === 'en') {
            console.log(`\nSkipping download for 'en' (use 'node loc-tools.js export' to update English sources).`);
            continue;
        }

        console.log(`\n=== Downloading EV3 Translations for '${lang}' -> ./translations/${lang}/ev3 ===`);
        let jsonSaved = 0;
        let jsonKeys = 0;
        let mdSaved = 0;
        let mdSkippedIdentical = 0;
        let mdMissing = 0;

        await runPool(files, 10, async (f) => {
            if (f.kind === 'json') {
                const res = await fetchTranslationFromApi(lang, f.crowdinRelPath, true);
                if (res.success && res.keys > 0) {
                    const targetPath = path.join(locRepoDir, 'translations', lang, f.crowdinRelPath);
                    ensureDir(path.dirname(targetPath));
                    const sorted = sortJson(res.data);
                    fs.writeFileSync(targetPath, JSON.stringify(sorted, null, 2), 'utf8');
                    jsonKeys += res.keys;
                    jsonSaved++;
                }
            } else {
                const res = await fetchTranslationFromApi(lang, f.crowdinRelPath, false);
                if (!res.success || !res.text || !res.text.trim()) {
                    mdMissing++;
                    return;
                }
                const enPath = path.join(locRepoDir, 'translations', 'en', f.crowdinRelPath);
                const enText = fs.existsSync(enPath) ? fs.readFileSync(enPath, 'utf8') : '';
                if (enText && normalizeNewlines(res.text) === normalizeNewlines(enText)) {
                    mdSkippedIdentical++;
                    return;
                }
                const targetPath = path.join(locRepoDir, 'translations', lang, f.crowdinRelPath);
                ensureDir(path.dirname(targetPath));
                fs.writeFileSync(targetPath, res.text, 'utf8');
                mdSaved++;
            }
        });

        console.log(`Completed '${lang}': JSON ${jsonSaved} files (${jsonKeys} keys), Markdown ${mdSaved} translated files (skipped ${mdSkippedIdentical} untranslated copies, ${mdMissing} missing).`);
    }
}

/**
 * Fetch or return cached upstream MakeCode Core translations (strings.json, webstrings.json, skillmap-strings.json)
 */
async function getUpstreamCoreTranslation(lang, filename, forceRefresh = false) {
    const coreCacheDir = path.join(cacheDir, 'core', lang);
    ensureDir(coreCacheDir);
    const cachedFilePath = path.join(coreCacheDir, filename);

    if (!forceRefresh && fs.existsSync(cachedFilePath)) {
        try {
            return JSON.parse(fs.readFileSync(cachedFilePath, 'utf8'));
        } catch (e) {
            // parse error, re-fetch
        }
    }

    if (lang === 'en') {
        const fallbackPath = path.join(ev3Dir, 'node_modules/pxt-core/built', filename);
        if (fs.existsSync(fallbackPath)) {
            const data = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
            fs.writeFileSync(cachedFilePath, JSON.stringify(data, null, 2), 'utf8');
            return data;
        }
        return {};
    }

    process.stdout.write(`  Fetching upstream core ${filename} (${lang})... `);
    const res = await fetchTranslationFromApi(lang, filename, true);
    if (res.success && res.keys > 0) {
        fs.writeFileSync(cachedFilePath, JSON.stringify(res.data, null, 2), 'utf8');
        console.log(`[OK] (${res.keys} keys)`);
        return res.data;
    }

    const fallbackPath = path.join(ev3Dir, 'node_modules/pxt-core/built', filename);
    if (fs.existsSync(fallbackPath)) {
        console.log(`[Fallback to English pxt-core built]`);
        return JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    }

    console.log(`[Not found]`);
    return {};
}

/**
 * Fetches upstream MakeCode core translations (strings.json, webstrings.json, skillmap-strings.json)
 * directly into <outTranslationsDir>/<lang>/ for pxt staticpkg --locs-src.
 */
async function fetchCoreTranslations(languages = [], outTranslationsDir = path.join(locRepoDir, 'translations'), forceRefresh = false) {
    ensureDir(outTranslationsDir);
    const transDir = path.join(locRepoDir, 'translations');

    let langs = languages;
    if (langs.length === 0) {
        if (fs.existsSync(transDir)) {
            langs = fs.readdirSync(transDir).filter(item => {
                return item !== 'en' && fs.statSync(path.join(transDir, item)).isDirectory();
            });
        } else if (fs.existsSync(path.join(ev3Dir, 'pxtarget.json'))) {
            langs = (getEv3TargetInfo().appTheme?.availableLocales || []).filter(l => l !== 'en');
        }
    }

    console.log(`\n=== Fetching Upstream MakeCode Core Strings -> ${outTranslationsDir} ===`);
    const coreFiles = ['strings.json', 'webstrings.json', 'skillmap-strings.json'];

    for (const lang of langs) {
        if (lang === 'en') continue;
        console.log(`\n--- ${lang} ---`);
        const langOutDir = path.join(outTranslationsDir, lang);
        ensureDir(langOutDir);

        for (const cf of coreFiles) {
            const data = await getUpstreamCoreTranslation(lang, cf, forceRefresh);
            if (data && Object.keys(data).length > 0) {
                fs.writeFileSync(path.join(langOutDir, cf), JSON.stringify(sortJson(data), null, 2), 'utf8');
            }
        }
    }

    console.log(`\nCore strings ready in ${outTranslationsDir}`);
}

/**
 * Compiles EV3 target translations and merges upstream core strings into output directory.
 */
async function compileTranslations(outLocalesDir = path.join(locRepoDir, 'locales'), forceRefreshCore = false) {
    console.log(`\n=== Compiling Translations -> ${outLocalesDir} ===`);
    const pxtarget = getEv3TargetInfo();
    const targetId = pxtarget.id || 'ev3';
    const files = getTargetStringFiles();
    const transDir = path.join(locRepoDir, 'translations');

    if (!fs.existsSync(transDir)) {
        console.log(`No translations folder found. Run 'node loc-tools.js download' first.`);
        return;
    }

    const languages = fs.readdirSync(transDir).filter(item => {
        return fs.statSync(path.join(transDir, item)).isDirectory();
    });

    for (const lang of languages) {
        console.log(`\n--- Compiling language: ${lang} ---`);
        const langDir = path.join(transDir, lang);
        const targetLocaleDir = path.join(outLocalesDir, lang);
        ensureDir(targetLocaleDir);

        const coreFiles = ['strings.json', 'webstrings.json', 'skillmap-strings.json'];
        for (const cf of coreFiles) {
            const coreData = await getUpstreamCoreTranslation(lang, cf, forceRefreshCore);
            if (coreData && Object.keys(coreData).length > 0) {
                fs.writeFileSync(path.join(targetLocaleDir, cf), JSON.stringify(coreData, null, 2), 'utf8');
            }
        }

        ['target-strings.json', 'sim-strings.json'].forEach(f => {
            const src = path.join(langDir, targetId, f);
            if (fs.existsSync(src)) {
                fs.copyFileSync(src, path.join(targetLocaleDir, f));
                console.log(`  Copied target file: ${f}`);
            }
        });

        const bundledStrings = {};
        files.filter(f => !f.crowdinRelPath.endsWith('target-strings.json') && !f.crowdinRelPath.endsWith('sim-strings.json')).forEach(f => {
            const src = path.join(langDir, f.crowdinRelPath);
            if (fs.existsSync(src)) {
                try {
                    const data = JSON.parse(fs.readFileSync(src, 'utf8'));
                    Object.assign(bundledStrings, data);
                } catch (e) {
                    console.error(`  Error reading ${src}:`, e.message);
                }
            }
        });

        const bundledSorted = sortJson(bundledStrings);
        const bundledCount = Object.keys(bundledSorted).length;
        fs.writeFileSync(path.join(targetLocaleDir, 'bundled-strings.json'), JSON.stringify(bundledSorted, null, 2), 'utf8');
        console.log(`  Compiled bundled-strings.json : ${bundledCount} keys`);
    }

    console.log(`\nCompilation complete! Output ready in ${outLocalesDir}`);
}

/**
 * Show coverage statistics for EV3 target strings & markdown docs
 */
function showStatus() {
    console.log(`\n=== BrickCode EV3 Target Localization Status ===`);
    const englishDir = path.join(locRepoDir, 'translations', 'en', 'ev3');
    const transDir = path.join(locRepoDir, 'translations');

    if (!fs.existsSync(englishDir)) {
        console.log('No translations/en/ev3 folder found. Run `node loc-tools.js export` first.');
        return;
    }

    function countStats(dir) {
        let jsonKeys = 0;
        let jsonFiles = 0;
        let mdFiles = 0;
        if (!fs.existsSync(dir)) return { jsonKeys, jsonFiles, mdFiles };
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                const sub = countStats(full);
                jsonKeys += sub.jsonKeys;
                jsonFiles += sub.jsonFiles;
                mdFiles += sub.mdFiles;
            } else if (entry.name.endsWith('.json')) {
                const data = JSON.parse(fs.readFileSync(full, 'utf8'));
                jsonKeys += Object.keys(data).length;
                jsonFiles++;
            } else if (entry.name.endsWith('.md')) {
                mdFiles++;
            }
        }
        return { jsonKeys, jsonFiles, mdFiles };
    }

    const srcStat = countStats(englishDir);
    console.log(`English Sources (translations/en/ev3): ${srcStat.jsonFiles} JSON files (${srcStat.jsonKeys} keys), ${srcStat.mdFiles} Markdown docs\n`);

    if (fs.existsSync(transDir)) {
        console.log('Target Translations:');
        fs.readdirSync(transDir).forEach(lang => {
            if (lang === 'en') return;
            const langEv3Dir = path.join(transDir, lang, 'ev3');
            if (fs.existsSync(langEv3Dir) && fs.statSync(langEv3Dir).isDirectory()) {
                const stat = countStats(langEv3Dir);
                const jsonPct = srcStat.jsonKeys ? ((stat.jsonKeys / srcStat.jsonKeys) * 100).toFixed(1) : '0.0';
                const mdPct = srcStat.mdFiles ? ((stat.mdFiles / srcStat.mdFiles) * 100).toFixed(1) : '0.0';
                console.log(`  ${lang.padEnd(8)} : JSON ${String(stat.jsonFiles).padStart(2)} files (${String(stat.jsonKeys).padStart(4)} keys, ${jsonPct}%) | Docs ${String(stat.mdFiles).padStart(3)}/${srcStat.mdFiles} files (${mdPct}%)`);
            }
        });
    }
}

/**
 * Crowdin API v2 helpers (uses CROWDIN_PERSONAL_TOKEN / CROWDIN_KEY and CROWDIN_PROJECT_ID)
 */
function getCrowdinConfig() {
    const token = process.env.CROWDIN_PERSONAL_TOKEN || process.env.CROWDIN_KEY;
    const projectId = process.env.CROWDIN_PROJECT_ID || '962343';
    if (!token) {
        throw new Error('Missing CROWDIN_PERSONAL_TOKEN (or CROWDIN_KEY) environment variable.');
    }
    return { token, projectId };
}

async function crowdinApi(method, urlPath, body, token) {
    for (let attempt = 1; attempt <= 6; attempt++) {
        try {
            const res = await fetch(`https://api.crowdin.com/api/v2${urlPath}`, {
                method,
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: body ? JSON.stringify(body) : undefined
            });
            if ((res.status === 429 || res.status >= 500) && attempt < 6) {
                await new Promise(r => setTimeout(r, 2000 * attempt));
                continue;
            }
            const text = await res.text();
            let data;
            try { data = JSON.parse(text); } catch { data = text; }
            if (!res.ok) {
                throw new Error(`Crowdin ${method} ${urlPath} -> ${res.status}: ${text}`);
            }
            return data;
        } catch (err) {
            if (attempt < 6 && (err.message === 'fetch failed' || err.code === 'ECONNRESET' || err.code === 'ETIMEDOUT')) {
                await new Promise(r => setTimeout(r, 2000 * attempt));
                continue;
            }
            throw err;
        }
    }
}

async function crowdinApiListAll(urlPath, token) {
    const items = [];
    let offset = 0;
    const limit = 500;
    while (true) {
        const sep = urlPath.includes('?') ? '&' : '?';
        const resp = await crowdinApi('GET', `${urlPath}${sep}limit=${limit}&offset=${offset}`, null, token);
        const batch = resp.data || [];
        items.push(...batch.map(x => x.data));
        if (batch.length < limit) break;
        offset += limit;
    }
    return items;
}

async function crowdinAddStorage(fileName, content, token) {
    for (let attempt = 1; attempt <= 6; attempt++) {
        try {
            const res = await fetch('https://api.crowdin.com/api/v2/storages', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Crowdin-API-FileName': fileName,
                    'Content-Type': 'application/octet-stream'
                },
                body: content
            });
            if ((res.status === 429 || res.status >= 500) && attempt < 6) {
                await new Promise(r => setTimeout(r, 2000 * attempt));
                continue;
            }
            const data = await res.json();
            if (!res.ok) {
                throw new Error(`Crowdin POST /storages (${fileName}) -> ${res.status}: ${JSON.stringify(data)}`);
            }
            return data.data.id;
        } catch (err) {
            if (attempt < 6 && (err.message === 'fetch failed' || err.code === 'ECONNRESET' || err.code === 'ETIMEDOUT')) {
                await new Promise(r => setTimeout(r, 2000 * attempt));
                continue;
            }
            throw err;
        }
    }
}

function walkLocalFiles(dir, relPrefix = '') {
    const results = [];
    if (!fs.existsSync(dir)) return results;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
        if (entry.isDirectory()) {
            results.push(...walkLocalFiles(fullPath, relPath));
        } else if (entry.name.endsWith('.json') || entry.name.endsWith('.md')) {
            results.push({ relPath, fullPath, fileName: entry.name });
        }
    }
    return results.sort((a, b) => a.relPath.localeCompare(b.relPath));
}

async function createCrowdinClientHelpers(projectId, token) {
    const dirByPath = new Map();
    const dirPromiseByPath = new Map();
    for (const d of await crowdinApiListAll(`/projects/${projectId}/directories`, token)) {
        dirByPath.set(d.path, d);
    }
    const fileByPath = new Map();
    for (const f of await crowdinApiListAll(`/projects/${projectId}/files`, token)) {
        fileByPath.set(f.path, f);
    }

    async function ensureSingleDir(fullPath, name, parentId) {
        if (dirByPath.has(fullPath)) return dirByPath.get(fullPath);
        if (dirPromiseByPath.has(`single:${fullPath}`)) return dirPromiseByPath.get(`single:${fullPath}`);

        const p = (async () => {
            const created = (await crowdinApi('POST', `/projects/${projectId}/directories`, {
                name,
                directoryId: parentId
            }, token)).data;
            dirByPath.set(created.path, created);
            console.log(`  [MKDIR] ${created.path} (id=${created.id})`);
            return created;
        })();

        dirPromiseByPath.set(`single:${fullPath}`, p);
        return p;
    }

    async function ensureCrowdinDir(crowdinDirPath) {
        if (dirByPath.has(crowdinDirPath)) return dirByPath.get(crowdinDirPath);
        if (dirPromiseByPath.has(crowdinDirPath)) return dirPromiseByPath.get(crowdinDirPath);

        const promise = (async () => {
            const parts = crowdinDirPath.split('/').filter(Boolean);
            let curPath = '';
            let parentId = undefined;
            for (const part of parts) {
                curPath += '/' + part;
                if (dirByPath.has(curPath)) {
                    parentId = dirByPath.get(curPath).id;
                } else {
                    const created = await ensureSingleDir(curPath, part, parentId);
                    parentId = created.id;
                }
            }
            return dirByPath.get(crowdinDirPath);
        })();

        dirPromiseByPath.set(crowdinDirPath, promise);
        return promise;
    }

    return { dirByPath, fileByPath, ensureCrowdinDir };
}

async function uploadTranslationFileToCrowdin(projectId, token, lang, fileObj, fullPath, fileName, crowdinPath) {
    const raw = fs.readFileSync(fullPath, 'utf8');
    if (crowdinPath.endsWith('.json')) {
        const parsed = JSON.parse(raw);
        if (Object.keys(parsed).length === 0) return null;
    } else if (!raw.trim()) {
        return null;
    }
    const storageId = await crowdinAddStorage(fileName, raw, token);
    const trResp = await crowdinApi('POST', `/projects/${projectId}/translations/${encodeURIComponent(lang)}`, {
        storageId,
        fileId: fileObj.id,
        importEqSuggestions: true,
        autoApproveImported: true
    }, token);
    return trResp.data?.info;
}

async function crowdinPreSync() {
    let diffOutput = '';
    try {
        diffOutput = cp.execFileSync('git', ['-C', locRepoDir, 'diff', '--name-status', '-M30', 'HEAD~1..HEAD', '--', 'translations/en'], { encoding: 'utf8' });
    } catch (e) {
        console.log('No parent commit available for crowdin-pre-sync; skipping rename sync.');
        return;
    }

    const renames = [];
    for (const line of diffOutput.split(/\r?\n/)) {
        if (!line.startsWith('R')) continue;
        const parts = line.split('\t');
        if (parts.length !== 3) continue;
        const oldPath = '/' + parts[1].replace(/^translations\/en\//, '');
        const newPath = '/' + parts[2].replace(/^translations\/en\//, '');
        if (oldPath !== newPath) renames.push({ oldPath, newPath });
    }

    if (renames.length === 0) {
        console.log('No renamed source files in HEAD~1..HEAD.');
        return;
    }

    const { token, projectId } = getCrowdinConfig();
    const { fileByPath, ensureCrowdinDir } = await createCrowdinClientHelpers(projectId, token);

    for (const { oldPath, newPath } of renames) {
        const oldFile = fileByPath.get(oldPath);
        if (!oldFile || fileByPath.has(newPath)) continue;

        const targetDirPath = path.posix.dirname(newPath);
        const targetDir = await ensureCrowdinDir(targetDirPath);
        const targetName = path.posix.basename(newPath);
        const ops = [];
        if (oldFile.directoryId !== targetDir.id) ops.push({ op: 'replace', path: '/directoryId', value: targetDir.id });
        if (oldFile.name !== targetName) ops.push({ op: 'replace', path: '/name', value: targetName });
        if (ops.length === 0) continue;

        const updated = (await crowdinApi('PATCH', `/projects/${projectId}/files/${oldFile.id}`, ops, token)).data;
        fileByPath.delete(oldPath);
        fileByPath.set(updated.path, updated);
        console.log(`  [CROWDIN RENAME] ${oldPath} -> ${updated.path} (id=${oldFile.id})`);
    }
}

async function crowdinPostSync() {
    let diffOutput = '';
    try {
        diffOutput = cp.execFileSync('git', ['-C', locRepoDir, 'diff', '--name-status', '-M30', 'HEAD~1..HEAD', '--', 'translations'], { encoding: 'utf8' });
    } catch (e) {
        console.log('No parent commit available for crowdin-post-sync; skipping restored translation upload.');
        return;
    }

    const items = [];
    for (const rawLine of diffOutput.split(/\r?\n/)) {
        if (!rawLine.trim()) continue;
        const parts = rawLine.split('\t');
        const status = parts[0];
        if (status === 'D' || status === 'R100') continue;
        const targetRel = (status.startsWith('R') ? parts[2] : parts[1] || '').trim().replace(/\\/g, '/');
        const m = targetRel.match(/^translations\/([^/]+)\/(.+)$/);
        if (!m || m[1] === 'en') continue;
        if (!m[2].endsWith('.md') && !m[2].endsWith('.json')) continue;
        const fullPath = path.join(locRepoDir, targetRel);
        if (!fs.existsSync(fullPath)) continue;
        items.push({ lang: m[1], crowdinPath: '/' + m[2], fullPath, fileName: path.posix.basename(m[2]) });
    }

    if (items.length === 0) {
        console.log('No restored translation files in HEAD~1..HEAD.');
        return;
    }

    const { token, projectId } = getCrowdinConfig();
    const { fileByPath } = await createCrowdinClientHelpers(projectId, token);
    console.log(`\n=== Uploading ${items.length} restored translation file(s) to Crowdin ===`);

    await runPool(items, 4, async (item) => {
        const fileObj = fileByPath.get(item.crowdinPath);
        if (!fileObj) {
            console.log(`  [SKIP] ${item.lang} ${item.crowdinPath} (missing on Crowdin)`);
            return;
        }
        try {
            const info = await uploadTranslationFileToCrowdin(projectId, token, item.lang, fileObj, item.fullPath, item.fileName, item.crowdinPath);
            if (info) {
                console.log(`  [OK] ${item.lang} ${item.crowdinPath}: imported=${info.imported?.strings || 0}, approved=${info.approved?.strings || 0}`);
            }
        } catch (err) {
            console.error(`  [ERR] ${item.lang} ${item.crowdinPath}: ${err.message}`);
        }
    });
}

async function crowdinPush(langsFilter = [], flags = []) {
    const { token, projectId } = getCrowdinConfig();
    const stringsOnly = flags.includes('--strings-only');
    const docsOnly = flags.includes('--docs-only');
    const skipExistingSources = flags.includes('--skip-existing-sources');

    const matchesFilter = (relPath) => {
        if (stringsOnly && !relPath.endsWith('.json')) return false;
        if (docsOnly && !relPath.endsWith('.md')) return false;
        return true;
    };

    console.log(`\n=== Pushing BrickCode EV3 localization to Crowdin project ${projectId} ===`);
    const project = (await crowdinApi('GET', `/projects/${projectId}`, null, token)).data;
    console.log(`Project: ${project.name} (${project.identifier}), target languages: ${project.targetLanguageIds.join(', ')}`);

    // 1. Load existing directories & files from Crowdin
    const { dirByPath, fileByPath, ensureCrowdinDir } = await createCrowdinClientHelpers(projectId, token);

    // 2. Upload/update English source files
    const enEv3Dir = path.join(locRepoDir, 'translations', 'en', 'ev3');
    if (!fs.existsSync(enEv3Dir)) {
        throw new Error(`Missing ${enEv3Dir}. Run 'node loc-tools.js export' first.`);
    }
    const sourceFiles = walkLocalFiles(enEv3Dir).filter(f => matchesFilter(f.relPath));
    console.log(`\n--- Syncing ${sourceFiles.length} English source files to /ev3 ---`);

    // Pre-create all needed directories sequentially to avoid any race conditions
    const uniqueDirs = [...new Set(sourceFiles.map(f => path.posix.dirname(`/ev3/${f.relPath}`)))].sort();
    for (const d of uniqueDirs) {
        await ensureCrowdinDir(d);
    }

    let createdCount = 0;
    let updatedCount = 0;
    let skippedCount = 0;

    await runPool(sourceFiles, 4, async (f) => {
        const crowdinPath = `/ev3/${f.relPath}`;
        const existing = fileByPath.get(crowdinPath);

        if (existing && skipExistingSources) {
            skippedCount++;
            return;
        }

        const dirPath = path.posix.dirname(crowdinPath);
        const dirObj = dirByPath.get(dirPath);
        const content = fs.readFileSync(f.fullPath, 'utf8');
        const storageId = await crowdinAddStorage(f.fileName, content, token);

        if (existing) {
            const updated = (await crowdinApi('PUT', `/projects/${projectId}/files/${existing.id}`, {
                storageId,
                updateOption: 'keep_translations'
            }, token)).data;
            fileByPath.set(crowdinPath, updated);
            updatedCount++;
            console.log(`  [UPDATED] ${crowdinPath} (id=${existing.id})`);
        } else {
            const created = (await crowdinApi('POST', `/projects/${projectId}/files`, {
                storageId,
                name: f.fileName,
                directoryId: dirObj.id
            }, token)).data;
            fileByPath.set(crowdinPath, created);
            createdCount++;
            console.log(`  [CREATED] ${crowdinPath} (id=${created.id})`);
        }
    });
    console.log(`Sources synced: ${createdCount} created, ${updatedCount} updated, ${skippedCount} skipped.`);

    // 3. Upload existing translations per language
    const transDir = path.join(locRepoDir, 'translations');
    const targetLangs = project.targetLanguageIds.filter(lang => {
        if (langsFilter.length > 0 && !langsFilter.includes(lang)) return false;
        return fs.existsSync(path.join(transDir, lang, 'ev3'));
    });

    for (const lang of targetLangs) {
        const langEv3Dir = path.join(transDir, lang, 'ev3');
        const transFiles = walkLocalFiles(langEv3Dir).filter(f => matchesFilter(f.relPath));
        console.log(`\n--- Uploading ${transFiles.length} translations for '${lang}' ---`);

        let totalImported = 0;
        let totalApproved = 0;
        let fileErrors = 0;

        await runPool(transFiles, 4, async (f) => {
            const crowdinPath = `/ev3/${f.relPath}`;
            const fileObj = fileByPath.get(crowdinPath);
            if (!fileObj) {
                console.log(`  [SKIP] ${crowdinPath} (missing on Crowdin)`);
                return;
            }
            try {
                const info = await uploadTranslationFileToCrowdin(projectId, token, lang, fileObj, f.fullPath, f.fileName, crowdinPath);
                if (!info) return;
                const imported = info?.imported?.strings || 0;
                const approved = info?.approved?.strings || 0;
                totalImported += imported;
                totalApproved += approved;
                if (imported > 0) {
                    console.log(`  [OK] ${crowdinPath.padEnd(55)} : imported ${imported}, approved ${approved}`);
                }
            } catch (err) {
                fileErrors++;
                console.error(`  [ERR] ${crowdinPath}: ${err.message}`);
            }
        });
        console.log(`Completed '${lang}': imported ${totalImported} strings, approved ${totalApproved} strings${fileErrors ? `, ${fileErrors} errors` : ''}.`);
    }

    await crowdinStatus();
}

async function crowdinStatus() {
    const { token, projectId } = getCrowdinConfig();
    const resp = await crowdinApi('GET', `/projects/${projectId}/languages/progress?limit=100`, null, token);
    console.log(`\n=== Crowdin Project ${projectId} Progress ===`);
    for (const item of resp.data || []) {
        const p = item.data;
        console.log(`  ${p.languageId.padEnd(8)} : translated ${p.translationProgress}% (${p.phrases.translated}/${p.phrases.total} strings, ${p.words.translated}/${p.words.total} words), approved ${p.approvalProgress}%`);
    }
}

const rawArgs = process.argv.slice(2);
const flags = [];
const flagValues = {};
const posArgs = [];
for (let i = 0; i < rawArgs.length; i++) {
    const a = rawArgs[i];
    if (a === '--out' && i + 1 < rawArgs.length) {
        flagValues['--out'] = rawArgs[++i];
    } else if (a.startsWith('--out=')) {
        flagValues['--out'] = a.slice('--out='.length);
    } else if (a.startsWith('--')) {
        flags.push(a);
    } else {
        posArgs.push(a);
    }
}
const command = posArgs[0] || 'status';

async function main() {
    if (command === 'export') {
        exportSources(flags);
    } else if (command === 'download') {
        const pxtarget = getEv3TargetInfo();
        const langs = posArgs.slice(1).length > 0 ? posArgs.slice(1) : (pxtarget.appTheme?.availableLocales || ['ru']).filter(l => l !== 'en');
        await downloadTranslations(langs, flags);
    } else if (command === 'fetch-core') {
        const outDir = flagValues['--out'] ? path.resolve(flagValues['--out']) : path.join(locRepoDir, 'translations');
        const refreshCore = flags.includes('--refresh-core');
        await fetchCoreTranslations(posArgs.slice(1), outDir, refreshCore);
    } else if (command === 'crowdin-push') {
        await crowdinPush(posArgs.slice(1), flags);
    } else if (command === 'crowdin-pre-sync') {
        await crowdinPreSync();
    } else if (command === 'crowdin-post-sync') {
        await crowdinPostSync();
    } else if (command === 'crowdin-status') {
        await crowdinStatus();
    } else if (command === 'compile') {
        const toSim = flags.includes('--to-sim');
        const refreshCore = flags.includes('--refresh-core');
        const outDir = toSim ? path.join(ev3Dir, 'sim/public/locales') : path.join(locRepoDir, 'locales');
        await compileTranslations(outDir, refreshCore);
    } else if (command === 'status') {
        showStatus();
    } else {
        console.log(`Usage: node loc-tools.js [status | export [--prune] | download <langs...> | fetch-core [langs...] [--out <dir>] | crowdin-push [langs...] | crowdin-pre-sync | crowdin-post-sync | crowdin-status | compile] [--strings-only] [--docs-only] [--skip-existing-sources] [--to-sim] [--refresh-core]`);
    }
}

main().catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
