/**
 * BrickCode Localization Manager
 * 
 * Target-only localization tool for BrickCode (EV3).
 * Note: Core MakeCode strings (strings.json, webstrings.json) are NOT maintained in our Crowdin.
 * They are automatically fetched from upstream MakeCode upon compilation.
 * 
 * Commands:
 *   node loc-tools.js status               - Prints target translation coverage and file counts
 *   node loc-tools.js export               - Re-exports original English EV3 strings from pxt-ev3 into ./translations/en/ev3
 *   node loc-tools.js download [langs]     - Downloads target translations from MakeCode Crowdin API into ./translations
 *   node loc-tools.js crowdin-push         - Uploads ./translations/en/ev3 sources and existing ./translations/<lang>/ev3 to your Crowdin project
 *   node loc-tools.js crowdin-status       - Shows translation progress in your Crowdin project
 *   node loc-tools.js compile [--to-sim]   - Compiles target translations + fetches upstream core strings into ./locales
 *                                            (or into ../pxt-ev3/sim/public/locales with --to-sim)
 *   node loc-tools.js compile --refresh-core - Forces refresh of cached upstream core translations
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const locRepoDir = __dirname;
const ev3Dir = path.resolve(locRepoDir, '../pxt-ev3');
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

/**
 * Returns ONLY files that belong to EV3 target (no pxt-core files).
 */
function getTargetFileList() {
    const pxtarget = getEv3TargetInfo();
    const targetId = pxtarget.id || 'ev3';
    const list = [];

    // 1. EV3 Target UI & Sim strings
    ['built/target-strings.json', 'built/sim-strings.json'].forEach(f => {
        const fullPath = path.join(ev3Dir, f);
        if (fs.existsSync(fullPath)) {
            list.push({
                crowdinRelPath: path.join(targetId, path.basename(f)).replace(/\\/g, '/'),
                sourcePath: fullPath,
                fileName: path.basename(f)
            });
        }
    });

    // 2. EV3 Bundled libraries (libs/*/_locales/*.json)
    (pxtarget.bundleddirs || []).forEach(dir => {
        const locdir = path.join(ev3Dir, dir, '_locales');
        if (fs.existsSync(locdir)) {
            fs.readdirSync(locdir).filter(f => /\.json$/i.test(f)).forEach(f => {
                const fullPath = path.join(locdir, f);
                list.push({
                    crowdinRelPath: path.join(targetId, f).replace(/\\/g, '/'),
                    sourcePath: fullPath,
                    fileName: f
                });
            });
        }
    });

    return list;
}

/**
 * Export English EV3 target strings from pxt-ev3 into ./translations/en/ev3
 */
function exportSources() {
    console.log(`\n=== Exporting English EV3 Target Strings from ${ev3Dir} -> ./translations/en/ev3 ===`);
    const files = getTargetFileList();
    let totalKeys = 0;

    files.forEach(f => {
        const outPath = path.join(locRepoDir, 'translations', 'en', f.crowdinRelPath);
        ensureDir(path.dirname(outPath));

        const data = JSON.parse(fs.readFileSync(f.sourcePath, 'utf8'));
        const sorted = sortJson(data);
        const keys = Object.keys(sorted).length;
        totalKeys += keys;

        fs.writeFileSync(outPath, JSON.stringify(sorted, null, 2), 'utf8');
        console.log(`  [OK] ${f.crowdinRelPath.padEnd(38)} : ${String(keys).padStart(5)} keys`);
    });

    console.log(`\nExported ${files.length} EV3 target files with ${totalKeys} total keys into ./translations/en/ev3\n`);
}

/**
 * Helper to fetch translation JSON from MakeCode public API
 */
function fetchTranslationFromApi(lang, filename) {
    return new Promise((resolve) => {
        const url = `https://makecode.com/api/translations?lang=${encodeURIComponent(lang)}&filename=${encodeURIComponent(filename)}&approved=true`;
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(data);
                    resolve({ filename, success: true, keys: Object.keys(parsed).length, data: parsed });
                } catch (e) {
                    resolve({ filename, success: false, keys: 0, error: e.message });
                }
            });
        }).on('error', (err) => {
            resolve({ filename, success: false, keys: 0, error: err.message });
        });
    });
}

/**
 * Download EV3 target translations (for initial sync or updating from upstream)
 */
async function downloadTranslations(languages = ['ru']) {
    const files = getTargetFileList();

    for (const lang of languages) {
        if (lang === 'en') {
            console.log(`\nSkipping download for 'en' (use 'node loc-tools.js export' to update English sources).`);
            continue;
        }

        console.log(`\n=== Downloading EV3 Target Translations for '${lang}' -> ./translations/${lang}/ev3 ===`);
        let langKeys = 0;
        let filesSaved = 0;

        for (const f of files) {
            const res = await fetchTranslationFromApi(lang, f.crowdinRelPath);
            if (res.success && res.keys > 0) {
                const targetPath = path.join(locRepoDir, 'translations', lang, f.crowdinRelPath);
                ensureDir(path.dirname(targetPath));

                const sorted = sortJson(res.data);
                fs.writeFileSync(targetPath, JSON.stringify(sorted, null, 2), 'utf8');
                langKeys += res.keys;
                filesSaved++;
                console.log(`  [OK] ${f.crowdinRelPath.padEnd(38)} : ${String(res.keys).padStart(5)} keys`);
            } else {
                console.log(`  [--] ${f.crowdinRelPath.padEnd(38)} : 0 keys (untranslated)`);
            }
        }
        console.log(`Completed '${lang}': ${filesSaved} files, ${langKeys} target keys.`);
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
    }

    // Try fetching from MakeCode API
    process.stdout.write(`  Fetching upstream core ${filename} (${lang})... `);
    const res = await fetchTranslationFromApi(lang, filename);
    if (res.success && res.keys > 0) {
        fs.writeFileSync(cachedFilePath, JSON.stringify(res.data, null, 2), 'utf8');
        console.log(`[OK] (${res.keys} keys)`);
        return res.data;
    }

    // If API returned nothing (e.g. offline or untranslated), try local pxt-core fallback
    const fallbackPath = path.join(ev3Dir, 'node_modules/pxt-core/built', filename);
    if (fs.existsSync(fallbackPath)) {
        console.log(`[Fallback to English pxt-core built]`);
        return JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    }

    console.log(`[Not found]`);
    return {};
}

/**
 * Compiles EV3 target translations and merges upstream core strings into output directory.
 */
async function compileTranslations(outLocalesDir = path.join(locRepoDir, 'locales'), forceRefreshCore = false) {
    console.log(`\n=== Compiling Translations -> ${outLocalesDir} ===`);
    const pxtarget = getEv3TargetInfo();
    const targetId = pxtarget.id || 'ev3';
    const files = getTargetFileList();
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

        // 1. Fetch & embed upstream Core translations (never kept in our Crowdin)
        const coreFiles = ['strings.json', 'webstrings.json', 'skillmap-strings.json'];
        for (const cf of coreFiles) {
            const coreData = await getUpstreamCoreTranslation(lang, cf, forceRefreshCore);
            if (coreData && Object.keys(coreData).length > 0) {
                fs.writeFileSync(path.join(targetLocaleDir, cf), JSON.stringify(coreData, null, 2), 'utf8');
            }
        }

        // 2. EV3 Target files (from our translations)
        ['target-strings.json', 'sim-strings.json'].forEach(f => {
            const src = path.join(langDir, targetId, f);
            if (fs.existsSync(src)) {
                fs.copyFileSync(src, path.join(targetLocaleDir, f));
                console.log(`  Copied target file: ${f}`);
            }
        });

        // 3. Merge all bundled EV3 library strings into bundled-strings.json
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
 * Show coverage statistics for EV3 target strings
 */
function showStatus() {
    console.log(`\n=== BrickCode EV3 Target Localization Status ===`);
    const englishDir = path.join(locRepoDir, 'translations', 'en', 'ev3');
    const transDir = path.join(locRepoDir, 'translations');

    if (!fs.existsSync(englishDir)) {
        console.log('No translations/en/ev3 folder found. Run `node loc-tools.js export` first.');
        return;
    }

    function countKeys(dir) {
        let count = 0;
        let files = 0;
        if (!fs.existsSync(dir)) return { count: 0, files: 0 };
        fs.readdirSync(dir).forEach(item => {
            const full = path.join(dir, item);
            if (fs.statSync(full).isDirectory()) {
                const sub = countKeys(full);
                count += sub.count;
                files += sub.files;
            } else if (item.endsWith('.json')) {
                const data = JSON.parse(fs.readFileSync(full, 'utf8'));
                count += Object.keys(data).length;
                files++;
            }
        });
        return { count, files };
    }

    const srcStat = countKeys(englishDir);
    console.log(`Original EV3 Target (English - translations/en): ${srcStat.files} files, ${srcStat.count} keys\n`);

    if (fs.existsSync(transDir)) {
        console.log('Target Translations:');
        fs.readdirSync(transDir).forEach(lang => {
            if (lang === 'en') return;
            const langEv3Dir = path.join(transDir, lang, 'ev3');
            if (fs.existsSync(langEv3Dir) && fs.statSync(langEv3Dir).isDirectory()) {
                const stat = countKeys(langEv3Dir);
                const pct = ((stat.count / srcStat.count) * 100).toFixed(1);
                console.log(`  ${lang.padEnd(8)} : ${stat.files} files, ${String(stat.count).padStart(5)} keys (${pct}% coverage)`);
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
    for (let attempt = 1; attempt <= 5; attempt++) {
        const res = await fetch(`https://api.crowdin.com/api/v2${urlPath}`, {
            method,
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: body ? JSON.stringify(body) : undefined
        });
        if (res.status === 429 && attempt < 5) {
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
    }
}

async function crowdinAddStorage(fileName, content, token) {
    for (let attempt = 1; attempt <= 5; attempt++) {
        const res = await fetch('https://api.crowdin.com/api/v2/storages', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Crowdin-API-FileName': fileName,
                'Content-Type': 'application/octet-stream'
            },
            body: content
        });
        if (res.status === 429 && attempt < 5) {
            await new Promise(r => setTimeout(r, 2000 * attempt));
            continue;
        }
        const data = await res.json();
        if (!res.ok) {
            throw new Error(`Crowdin POST /storages (${fileName}) -> ${res.status}: ${JSON.stringify(data)}`);
        }
        return data.data.id;
    }
}

async function crowdinPush(langsFilter = []) {
    const { token, projectId } = getCrowdinConfig();
    console.log(`\n=== Pushing BrickCode EV3 localization to Crowdin project ${projectId} ===`);

    const projectResp = await crowdinApi('GET', `/projects/${projectId}`, null, token);
    const project = projectResp.data;
    console.log(`Project: ${project.name} (${project.identifier}), target languages: ${project.targetLanguageIds.join(', ')}`);

    // 1. Ensure /ev3 directory exists
    const dirsResp = await crowdinApi('GET', `/projects/${projectId}/directories?limit=500`, null, token);
    let ev3CrowdinDir = (dirsResp.data || []).find(d => d.data.path === '/ev3' || d.data.name === 'ev3')?.data;
    if (!ev3CrowdinDir) {
        const created = await crowdinApi('POST', `/projects/${projectId}/directories`, { name: 'ev3' }, token);
        ev3CrowdinDir = created.data;
        console.log(`Created Crowdin directory /ev3 (id=${ev3CrowdinDir.id})`);
    }

    // 2. List existing files in /ev3
    const filesResp = await crowdinApi('GET', `/projects/${projectId}/files?directoryId=${ev3CrowdinDir.id}&limit=500`, null, token);
    const existingFiles = new Map();
    for (const item of filesResp.data || []) {
        existingFiles.set(item.data.name, item.data);
    }

    // 3. Upload/update all English source files from ./translations/en/ev3
    const enEv3Dir = path.join(locRepoDir, 'translations', 'en', 'ev3');
    if (!fs.existsSync(enEv3Dir)) {
        throw new Error(`Missing ${enEv3Dir}. Run 'node loc-tools.js export' first.`);
    }
    const sourceFiles = fs.readdirSync(enEv3Dir).filter(f => f.endsWith('.json')).sort();
    console.log(`\n--- Uploading ${sourceFiles.length} English source files to /ev3 ---`);

    const fileIdByName = new Map();
    for (const fileName of sourceFiles) {
        const content = fs.readFileSync(path.join(enEv3Dir, fileName), 'utf8');
        const storageId = await crowdinAddStorage(fileName, content, token);
        const existing = existingFiles.get(fileName);
        if (existing) {
            await crowdinApi('PUT', `/projects/${projectId}/files/${existing.id}`, {
                storageId,
                updateOption: 'keep_translations'
            }, token);
            fileIdByName.set(fileName, existing.id);
            console.log(`  [UPDATED] /ev3/${fileName} (id=${existing.id})`);
        } else {
            const created = await crowdinApi('POST', `/projects/${projectId}/files`, {
                storageId,
                name: fileName,
                directoryId: ev3CrowdinDir.id
            }, token);
            fileIdByName.set(fileName, created.data.id);
            console.log(`  [CREATED] /ev3/${fileName} (id=${created.data.id})`);
        }
    }

    // 4. Upload existing translations for each language
    const transDir = path.join(locRepoDir, 'translations');
    const targetLangs = project.targetLanguageIds.filter(lang => {
        if (langsFilter.length > 0 && !langsFilter.includes(lang)) return false;
        return fs.existsSync(path.join(transDir, lang, 'ev3'));
    });

    for (const lang of targetLangs) {
        const langEv3Dir = path.join(transDir, lang, 'ev3');
        const transFiles = fs.readdirSync(langEv3Dir).filter(f => f.endsWith('.json')).sort();
        console.log(`\n--- Uploading ${transFiles.length} translations for '${lang}' ---`);

        let totalImported = 0;
        let totalApproved = 0;

        for (const fileName of transFiles) {
            const fileId = fileIdByName.get(fileName);
            if (!fileId) {
                console.log(`  [SKIP] ${fileName} (not in source files)`);
                continue;
            }
            const raw = fs.readFileSync(path.join(langEv3Dir, fileName), 'utf8');
            const parsed = JSON.parse(raw);
            if (Object.keys(parsed).length === 0) continue;

            const storageId = await crowdinAddStorage(fileName, raw, token);
            const trResp = await crowdinApi('POST', `/projects/${projectId}/translations/${encodeURIComponent(lang)}`, {
                storageId,
                fileId,
                importEqSuggestions: true,
                autoApproveImported: true
            }, token);

            const info = trResp.data?.info;
            const imported = info?.imported?.strings || 0;
            const approved = info?.approved?.strings || 0;
            totalImported += imported;
            totalApproved += approved;
            console.log(`  [OK] ${fileName.padEnd(36)} : imported ${imported}, approved ${approved}`);
        }
        console.log(`Completed '${lang}': imported ${totalImported} strings, approved ${totalApproved} strings.`);
    }

    await crowdinStatus();
}

async function crowdinStatus() {
    const { token, projectId } = getCrowdinConfig();
    const resp = await crowdinApi('GET', `/projects/${projectId}/languages/progress?limit=100`, null, token);
    console.log(`\n=== Crowdin Project ${projectId} Progress ===`);
    for (const item of resp.data || []) {
        const p = item.data;
        console.log(`  ${p.languageId.padEnd(8)} : translated ${p.translationProgress}% (${p.phrases.translated}/${p.phrases.total} strings), approved ${p.approvalProgress}%`);
    }
}

const args = process.argv.slice(2);
const command = args[0] || 'status';

async function main() {
    if (command === 'export') {
        exportSources();
    } else if (command === 'download') {
        const pxtarget = getEv3TargetInfo();
        const langs = args.slice(1).length > 0 ? args.slice(1) : (pxtarget.appTheme?.availableLocales || ['ru']).filter(l => l !== 'en');
        await downloadTranslations(langs);
    } else if (command === 'crowdin-push') {
        await crowdinPush(args.slice(1));
    } else if (command === 'crowdin-status') {
        await crowdinStatus();
    } else if (command === 'compile') {
        const toSim = args.includes('--to-sim');
        const refreshCore = args.includes('--refresh-core');
        const outDir = toSim ? path.join(ev3Dir, 'sim/public/locales') : path.join(locRepoDir, 'locales');
        await compileTranslations(outDir, refreshCore);
    } else if (command === 'status') {
        showStatus();
    } else {
        console.log(`Usage: node loc-tools.js [status | export | download <langs...> | crowdin-push [langs...] | crowdin-status | compile [--to-sim] [--refresh-core]]`);
    }
}

main().catch(err => {
    console.error('Error:', err);
    process.exit(1);
});
