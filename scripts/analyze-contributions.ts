import fs from 'node:fs';
import path from 'node:path';
import type { WikiContribution } from './sync-wikimedia.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const CACHE_FILE = path.join(DATA_DIR, 'wikimedia-cache.json');
const ANALYSIS_FILE = path.join(DATA_DIR, 'contributions-analysis.json');

export function analyzeContributions(): void {
  if (!fs.existsSync(CACHE_FILE)) {
    throw new Error(`Cache introuvable : ${CACHE_FILE}. Exécutez d'abord npm run sync:wikimedia`);
  }

  const cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
  const contributions = (cache.contributions ?? []) as WikiContribution[];

  const byYear: Record<string, number> = {};
  const byWikiAndYear: Record<string, Record<string, number>> = {};
  const campaignHashtags: Record<string, number> = {};
  const createdArticlesFr: Array<{ title: string; timestamp: string; comment: string; size: number }> = [];
  const createdArticlesFon: Array<{ title: string; timestamp: string; comment: string; size: number }> = [];
  const notableMainspaceEdits: Array<{ wiki: string; title: string; timestamp: string; sizediff: number; comment: string }> = [];

  for (const c of contributions) {
    const year = c.timestamp?.slice(0, 4) || 'unknown';
    byYear[year] = (byYear[year] ?? 0) + 1;
    if (!byWikiAndYear[c.wiki]) byWikiAndYear[c.wiki] = {};
    byWikiAndYear[c.wiki][year] = (byWikiAndYear[c.wiki][year] ?? 0) + 1;

    // Hashtags in edit summaries
    const tags = c.comment?.match(/#[A-Za-z0-9_-]+/g) ?? [];
    for (const tag of tags) {
      campaignHashtags[tag] = (campaignHashtags[tag] ?? 0) + 1;
    }

    if (c.new && c.ns === 0) {
      if (c.wiki === 'frwiki') {
        createdArticlesFr.push({
          title: c.title,
          timestamp: c.timestamp,
          comment: c.comment,
          size: c.size,
        });
      } else if (c.wiki === 'fonwiki') {
        createdArticlesFon.push({
          title: c.title,
          timestamp: c.timestamp,
          comment: c.comment,
          size: c.size,
        });
      }
    }

    if (c.ns === 0 && Math.abs(c.sizediff ?? 0) >= 2000 && notableMainspaceEdits.length < 40) {
      notableMainspaceEdits.push({
        wiki: c.wiki,
        title: c.title,
        timestamp: c.timestamp,
        sizediff: c.sizediff,
        comment: c.comment,
      });
    }
  }

  const sortedHashtags = Object.entries(campaignHashtags)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([hashtag, count]) => ({ hashtag, count }));

  const analysis = {
    analyzedAt: new Date().toISOString(),
    sourceSyncedAt: cache.syncedAt,
    username: cache.username,
    totalGlobalEdits: cache.globalUserInfo?.totalGlobalEdits ?? 0,
    activeWikisCount: cache.globalUserInfo?.activeWikisCount ?? 0,
    sampledContributionsCount: contributions.length,
    yearlyDistributionFromSample: Object.entries(byYear)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([year, count]) => ({ year, count })),
    byWikiAndYear,
    campaignHashtags: sortedHashtags,
    createdArticlesFrCount: createdArticlesFr.length,
    createdArticlesFr: createdArticlesFr.slice(0, 150),
    createdArticlesFonCount: createdArticlesFon.length,
    createdArticlesFon: createdArticlesFon.slice(0, 60),
    notableMainspaceEdits,
  };

  fs.writeFileSync(ANALYSIS_FILE, JSON.stringify(analysis, null, 2), 'utf-8');
  console.log(`✓ Analyse des contributions générée -> ${ANALYSIS_FILE}`);
  console.log(`  - Éditions globales vérifiées : ${analysis.totalGlobalEdits}`);
  console.log(`  - Créations d'articles frwiki (échantillon API) : ${analysis.createdArticlesFrCount}`);
  console.log(`  - Créations d'articles fonwiki (échantillon API) : ${analysis.createdArticlesFonCount}`);
  console.log(`  - Hashtags de campagne détectés :`, sortedHashtags.slice(0, 6));
}

const isDirectRun = process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]));
if (isDirectRun) {
  analyzeContributions();
}
