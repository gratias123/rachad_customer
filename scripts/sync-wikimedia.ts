import fs from 'node:fs';
import path from 'node:path';

const USER_NAME = 'Chado07';
const USER_AGENT =
  'AbdelKarimPortfolioSync/1.0 (https://commons.wikimedia.org/wiki/User:Chado07)';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const CACHE_FILE = path.join(DATA_DIR, 'wikimedia-cache.json');

export interface WikiContribution {
  wiki: string;
  userid: number;
  user: string;
  pageid: number;
  revid: number;
  parentid: number;
  ns: number;
  title: string;
  timestamp: string;
  comment: string;
  size: number;
  sizediff: number;
  new?: boolean;
  minor?: boolean;
  top?: boolean;
  tags: string[];
}

export interface WikiPlatformSummary {
  wiki: string;
  domain: string;
  label: string;
  editcount: number;
  registration: string;
  groups: string[];
  fetchedContributionsCount: number;
  newPagesCreatedCount: number;
  recentContributions: WikiContribution[];
}

export interface DiffPublication {
  title: string;
  url: string;
  date: string;
  author: string;
  excerpt: string;
  category: string;
  source: string;
}

const PLATFORMS = [
  { wiki: 'frwiki', domain: 'fr.wikipedia.org', label: 'Wikipédia en français' },
  { wiki: 'wikidatawiki', domain: 'www.wikidata.org', label: 'Wikidata' },
  { wiki: 'commonswiki', domain: 'commons.wikimedia.org', label: 'Wikimedia Commons' },
  { wiki: 'metawiki', domain: 'meta.wikimedia.org', label: 'Meta-Wiki' },
  { wiki: 'fonwiki', domain: 'fon.wikipedia.org', label: 'Wikipédia en fon' },
  { wiki: 'frwikiquote', domain: 'fr.wikiquote.org', label: 'Wikiquote en français' },
  { wiki: 'frwikinews', domain: 'fr.wikinews.org', label: 'Wikinews en français' },
];

async function fetchJsonWithRetry(url: string, retries = 3): Promise<any> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        if (response.status === 429 || response.status >= 500) {
          await new Promise((r) => setTimeout(r, 800 * attempt));
          continue;
        }
        throw new Error(`HTTP ${response.status} for ${url}`);
      }
      return await response.json();
    } catch (err) {
      lastError = err;
      await new Promise((r) => setTimeout(r, 600 * attempt));
    }
  }
  throw lastError;
}

async function fetchTextWithRetry(url: string, retries = 3): Promise<string> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT },
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} for ${url}`);
      }
      return await response.text();
    } catch (err) {
      lastError = err;
      await new Promise((r) => setTimeout(r, 600 * attempt));
    }
  }
  throw lastError;
}

async function fetchAllUserContribs(domain: string, wiki: string, maxPages = 30): Promise<WikiContribution[]> {
  const all: WikiContribution[] = [];
  let uccontinue: string | undefined;
  let pageCount = 0;

  while (pageCount < maxPages) {
    const params = new URLSearchParams({
      action: 'query',
      format: 'json',
      formatversion: '2',
      list: 'usercontribs',
      ucuser: USER_NAME,
      uclimit: '500',
      ucprop: 'ids|title|timestamp|comment|flags|size|sizediff|tags',
    });
    if (uccontinue) {
      params.set('uccontinue', uccontinue);
    }

    const url = `https://${domain}/w/api.php?${params.toString()}`;
    const data = await fetchJsonWithRetry(url);
    const items = (data?.query?.usercontribs ?? []) as Array<Omit<WikiContribution, 'wiki'>>;
    for (const item of items) {
      all.push({ ...item, wiki });
    }

    uccontinue = data?.continue?.uccontinue;
    pageCount++;
    if (!uccontinue) break;
  }

  return all;
}

async function fetchWikiPageContent(domain: string, title: string): Promise<string | null> {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    prop: 'revisions',
    rvprop: 'content',
    rvslots: 'main',
    titles: title,
  });
  const data = await fetchJsonWithRetry(`https://${domain}/w/api.php?${params.toString()}`);
  const page = data?.query?.pages?.[0];
  if (!page || page.missing) return null;
  return page.revisions?.[0]?.slots?.main?.content ?? null;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&#8217;/g, '’')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#8211;/g, '–')
    .replace(/&#038;/g, '&')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/<[^>]+>/g, '')
    .trim();
}

async function fetchDiffAuthorArticles(): Promise<DiffPublication[]> {
  const url = 'https://diff.wikimedia.org/fr/author/chado07/';
  const html = await fetchTextWithRetry(url);

  const articles: DiffPublication[] = [];
  const articleRegex = /<article[\s\S]*?<\/article>/gi;
  const blocks = html.match(articleRegex) ?? [];

  for (const block of blocks) {
    const linkMatch = block.match(/<h[23][^>]*>\s*<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
    if (!linkMatch) continue;
    const articleUrl = linkMatch[1];
    const title = decodeHtmlEntities(linkMatch[2]);
    const dateMatch = block.match(/<time[^>]+datetime="([^"]+)"[^>]*>([^<]+)<\/time>/i);
    const excerptMatch = block.match(/<div class="entry-summary"[^>]*>([\s\S]*?)<\/div>/i) ||
      block.match(/<p>([\s\S]*?)<\/p>/i);

    articles.push({
      title,
      url: articleUrl,
      date: dateMatch ? dateMatch[1].slice(0, 10) : '',
      author: 'Abdel KARIM (Chado07)',
      excerpt: excerptMatch ? decodeHtmlEntities(excerptMatch[1]) : '',
      category: 'Publication communautaire',
      source: 'Wikimedia Diff',
    });
  }

  return articles;
}

export async function syncWikimedia(): Promise<void> {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  console.log(`Synchronisation Wikimedia pour ${USER_NAME}...`);

  const globalInfoRaw = await fetchJsonWithRetry(
    `https://meta.wikimedia.org/w/api.php?action=query&format=json&meta=globaluserinfo&guiuser=${USER_NAME}&guiprop=groups|merged|editcount`
  );
  const globalUser = globalInfoRaw?.query?.globaluserinfo ?? {};
  const mergedAccounts = (globalUser.merged ?? [])
    .filter((m: any) => m.editcount > 0)
    .sort((a: any, b: any) => b.editcount - a.editcount);

  const platformSummaries: WikiPlatformSummary[] = [];
  const allContributions: WikiContribution[] = [];

  for (const p of PLATFORMS) {
    try {
      const userRes = await fetchJsonWithRetry(
        `https://${p.domain}/w/api.php?action=query&format=json&list=users&ususers=${USER_NAME}&usprop=editcount|registration|groups`
      );
      const u = userRes?.query?.users?.[0] ?? {};
      const contribs = await fetchAllUserContribs(p.domain, p.wiki, 30);
      allContributions.push(...contribs);

      const newPagesCreated = contribs.filter((c) => c.new && c.ns === 0).length;
      platformSummaries.push({
        wiki: p.wiki,
        domain: p.domain,
        label: p.label,
        editcount: u.editcount ?? 0,
        registration: u.registration ?? '',
        groups: (u.groups ?? []).filter((g: string) => g !== '*'),
        fetchedContributionsCount: contribs.length,
        newPagesCreatedCount: newPagesCreated,
        recentContributions: contribs.slice(0, 30),
      });
      console.log(`  ✓ ${p.label}: ${u.editcount ?? 0} modifications totales (${contribs.length} récupérées, ${newPagesCreated} créations ns=0)`);
    } catch (err) {
      console.warn(`  ⚠ Erreur sur ${p.domain}:`, err);
    }
  }

  const [
    metaUserPage,
    frUserPage,
    frSuivisPage,
    awaClimatePage,
    awaDigitalisePage,
    awwMentorsPage,
    awwWorkshopPage,
    diffArticles,
  ] = await Promise.all([
    fetchWikiPageContent('meta.wikimedia.org', 'User:Chado07').catch(() => null),
    fetchWikiPageContent('fr.wikipedia.org', 'Utilisateur:Chado07').catch(() => null),
    fetchWikiPageContent('fr.wikipedia.org', 'Utilisateur:Chado07/Suivis').catch(() => null),
    fetchWikiPageContent('meta.wikimedia.org', 'AWA_Inclusion_and_Climate_Justice_Project/Abdel_Karim').catch(() => null),
    fetchWikiPageContent('meta.wikimedia.org', 'Event:AWA_Digitalise_Youth_Fellow-KARIM_RACHAD_ABDEL').catch(() => null),
    fetchWikiPageContent('meta.wikimedia.org', 'AWW_On_WikiSkills_Mentorship_Program/Mentors').catch(() => null),
    fetchWikiPageContent('meta.wikimedia.org', 'Event:Africa_Wiki_Women_Skill_Up_Workshop_2026/Août').catch(() => null),
    fetchDiffAuthorArticles().catch(() => []),
  ]);

  const payload = {
    syncedAt: new Date().toISOString(),
    username: USER_NAME,
    globalUserInfo: {
      id: globalUser.id,
      home: globalUser.home,
      registration: globalUser.registration,
      totalGlobalEdits: globalUser.editcount ?? 0,
      activeWikisCount: mergedAccounts.length,
      mergedAccounts: mergedAccounts.map((m: any) => ({
        wiki: m.wiki,
        url: m.url,
        editcount: m.editcount,
        registration: m.registration,
        groups: m.groups ?? [],
      })),
    },
    platforms: platformSummaries,
    contributions: allContributions,
    diffPublications: diffArticles,
    sourcePages: {
      metaUserPage,
      frUserPage,
      frSuivisPage,
      awaClimatePage,
      awaDigitalisePage,
      awwMentorsPage,
      awwWorkshopPage,
    },
  };

  fs.writeFileSync(CACHE_FILE, JSON.stringify(payload, null, 2), 'utf-8');
  console.log(`Cache Wikimedia sauvegardé dans ${CACHE_FILE}`);
}

const isDirectRun = process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]));
if (isDirectRun) {
  syncWikimedia().catch((err) => {
    console.error('Échec sync-wikimedia:', err);
    process.exit(1);
  });
}
