import fs from 'node:fs';
import path from 'node:path';

const USER_NAME = 'Chado07';
const USER_AGENT =
  'AbdelKarimPortfolioCommonsSync/1.0 (https://commons.wikimedia.org/wiki/User:Chado07)';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const COMMONS_CACHE_FILE = path.join(DATA_DIR, 'commons-files.json');
const LOCAL_MEDIA_DIR = path.resolve(process.cwd(), 'public/media/commons');

export interface CommonsFileRecord {
  name: string;
  title: string;
  timestamp: string;
  user: string;
  url: string;
  descriptionUrl: string;
  localPath?: string;
  mime: string;
  size: number;
  width: number;
  height: number;
  description: string;
  artist: string;
  credit: string;
  licenseShortName: string;
  licenseUrl: string;
  attributionRequired: boolean;
  usageTerms: string;
}

function stripHtml(html: string | undefined): string {
  if (!html) return '';
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchJsonWithRetry(url: string, retries = 3): Promise<any> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        if (response.status === 429 || response.status >= 500) {
          await new Promise((r) => setTimeout(r, 800 * attempt));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      lastError = err;
      await new Promise((r) => setTimeout(r, 600 * attempt));
    }
  }
  throw lastError;
}

async function downloadFileIfMissing(url: string, destPath: string): Promise<boolean> {
  try {
    if (fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
      return true;
    }
    const response = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) return false;
    const buffer = Buffer.from(await response.arrayBuffer());
    fs.writeFileSync(destPath, buffer);
    return true;
  } catch {
    return false;
  }
}

export async function syncCommonsFiles(): Promise<void> {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(LOCAL_MEDIA_DIR, { recursive: true });

  console.log(`Récupération des fichiers Wikimedia Commons pour ${USER_NAME}...`);
  const allFiles: CommonsFileRecord[] = [];
  let aicontinue: string | undefined;
  let pages = 0;

  while (pages < 10) {
    const params = new URLSearchParams({
      action: 'query',
      format: 'json',
      formatversion: '2',
      list: 'allimages',
      aiuser: USER_NAME,
      aisort: 'timestamp',
      aidir: 'older',
      ailimit: '50',
      aiprop: 'timestamp|user|url|size|mime|dimensions|extmetadata',
    });
    if (aicontinue) params.set('aicontinue', aicontinue);

    const data = await fetchJsonWithRetry(
      `https://commons.wikimedia.org/w/api.php?${params.toString()}`
    );
    const items = data?.query?.allimages ?? [];

    for (const item of items) {
      const ext = item.extmetadata ?? {};
      allFiles.push({
        name: item.name,
        title: `File:${item.name}`,
        timestamp: item.timestamp,
        user: item.user,
        url: item.url,
        descriptionUrl: item.descriptionurl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(item.name)}`,
        mime: item.mime,
        size: item.size,
        width: item.width,
        height: item.height,
        description: stripHtml(ext.ImageDescription?.value),
        artist: stripHtml(ext.Artist?.value) || item.user,
        credit: stripHtml(ext.Credit?.value) || 'Wikimedia Commons',
        licenseShortName: ext.LicenseShortName?.value || 'CC BY-SA 4.0',
        licenseUrl: ext.LicenseUrl?.value || '',
        attributionRequired: ext.AttributionRequired?.value !== 'false',
        usageTerms: stripHtml(ext.UsageTerms?.value),
      });
    }

    aicontinue = data?.continue?.aicontinue;
    pages++;
    if (!aicontinue) break;
  }

  // Ensure key priority files are checked via imageinfo (including Chado07.jpg)
  const keyTitles = [
    'File:Chado07.jpg',
    'File:Chado07_AWA_Fellow_2026.jpg',
    'File:Éditathon_de_Wiki_de_Wiki_Fon_du_5_septembre_2025.jpg',
    'File:Anne_Savinel-Barras_au_Festival_international_de_Géographie_2026.jpg',
    'File:Pastoralisme_au_Festival_international_de_Géographie_2026.jpg',
    'File:Seine_à_Vitry.jpg',
  ];

  const infoParams = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    prop: 'imageinfo',
    titles: keyTitles.join('|'),
    iiprop: 'url|extmetadata|size|mime|timestamp|user|dimensions',
    iiurlwidth: '1200',
  });
  const infoRes = await fetchJsonWithRetry(
    `https://commons.wikimedia.org/w/api.php?${infoParams.toString()}`
  );

  for (const page of infoRes?.query?.pages ?? []) {
    const ii = page?.imageinfo?.[0];
    if (!ii) continue;
    const fileName = page.title.replace(/^File:/, '').replace(/ /g, '_');
    const safeFileName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
    const downloadUrl = ii.thumburl || ii.url;
    const dest = path.join(LOCAL_MEDIA_DIR, safeFileName);
    const ok = await downloadFileIfMissing(downloadUrl, dest);
    const existing = allFiles.find((f) => f.name.replace(/ /g, '_') === fileName);
    if (existing && ok) {
      existing.localPath = `/media/commons/${safeFileName}`;
    } else if (!existing) {
      const ext = ii.extmetadata ?? {};
      allFiles.push({
        name: fileName,
        title: page.title,
        timestamp: ii.timestamp,
        user: ii.user,
        url: ii.url,
        descriptionUrl: ii.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
        localPath: ok ? `/media/commons/${safeFileName}` : undefined,
        mime: ii.mime,
        size: ii.size,
        width: ii.width,
        height: ii.height,
        description: stripHtml(ext.ImageDescription?.value),
        artist: stripHtml(ext.Artist?.value) || ii.user,
        credit: stripHtml(ext.Credit?.value) || 'Wikimedia Commons',
        licenseShortName: ext.LicenseShortName?.value || 'CC BY 4.0',
        licenseUrl: ext.LicenseUrl?.value || '',
        attributionRequired: ext.AttributionRequired?.value !== 'false',
        usageTerms: stripHtml(ext.UsageTerms?.value),
      });
    }
  }

  // Also cache up to 6 documentary thumbnails from the fetched list
  const extraImages = allFiles
    .filter((f) => f.mime.startsWith('image/') && !f.localPath)
    .slice(0, 6);

  for (const img of extraImages) {
    const safeFileName = img.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const dest = path.join(LOCAL_MEDIA_DIR, safeFileName);
    const ok = await downloadFileIfMissing(img.url, dest);
    if (ok) {
      img.localPath = `/media/commons/${safeFileName}`;
    }
  }

  const output = {
    syncedAt: new Date().toISOString(),
    username: USER_NAME,
    totalFetchedFiles: allFiles.length,
    mimeBreakdown: allFiles.reduce<Record<string, number>>((acc, f) => {
      acc[f.mime] = (acc[f.mime] ?? 0) + 1;
      return acc;
    }, {}),
    files: allFiles,
  };

  fs.writeFileSync(COMMONS_CACHE_FILE, JSON.stringify(output, null, 2), 'utf-8');
  console.log(`  ✓ ${allFiles.length} fichiers Commons indexés -> ${COMMONS_CACHE_FILE}`);
}

const isDirectRun = process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]));
if (isDirectRun) {
  syncCommonsFiles().catch((err) => {
    console.error('Échec sync-commons-files:', err);
    process.exit(1);
  });
}
