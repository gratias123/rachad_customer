import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const CACHE_FILE = path.join(DATA_DIR, 'wikimedia-cache.json');
const COMMONS_FILE = path.join(DATA_DIR, 'commons-files.json');
const ANALYSIS_FILE = path.join(DATA_DIR, 'contributions-analysis.json');
const REPORT_FILE = path.join(DATA_DIR, 'profile-report.json');

export function generateProfileReport(): void {
  if (!fs.existsSync(CACHE_FILE) || !fs.existsSync(ANALYSIS_FILE)) {
    throw new Error('Exécutez d’abord npm run sync:wikimedia et analyze-contributions.');
  }

  const cache = JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8'));
  const analysis = JSON.parse(fs.readFileSync(ANALYSIS_FILE, 'utf-8'));
  const commons = fs.existsSync(COMMONS_FILE)
    ? JSON.parse(fs.readFileSync(COMMONS_FILE, 'utf-8'))
    : { totalFetchedFiles: 0, files: [], mimeBreakdown: {} };

  const report = {
    generatedAt: new Date().toISOString(),
    identity: {
      professionalName: 'Abdel KARIM',
      fullNameVariants: ['Rachad Abdel KARIM', 'KARIM RACHAD ABDEL', 'Kolawole Abdel Karim'],
      wikimediaUsername: 'Chado07',
      country: 'Bénin',
      verifiedTitle: 'Biogéographe · Wikimédien · Formateur',
      publicEmail: 'krachadabdel@gmail.com',
      linkedinUrl: 'https://www.linkedin.com/in/abdel-karim-94807219b/',
      editorialSignature: '« Faire du savoir libre un levier d’inclusion et d’impact. »',
    },
    verifiedStats: {
      totalGlobalEdits: cache.globalUserInfo?.totalGlobalEdits ?? 0,
      activeWikisCount: cache.globalUserInfo?.activeWikisCount ?? 0,
      registrationDate: cache.globalUserInfo?.registration ?? '2024-01-26T00:48:57Z',
      platforms: cache.platforms.map((p: any) => ({
        wiki: p.wiki,
        label: p.label,
        domain: p.domain,
        editcount: p.editcount,
        groups: p.groups,
        registration: p.registration,
      })),
      commonsFilesSampled: commons.totalFetchedFiles,
      diffArticlesCount: (cache.diffPublications ?? []).length,
      createdArticlesFrSampled: analysis.createdArticlesFrCount,
      createdArticlesFonSampled: analysis.createdArticlesFonCount,
    },
    distinctions: [
      {
        title: 'Vainqueur — Prix par équipe (Équipe 14)',
        event: 'Wikiconcours septembre 2024 (Wikipédia en français)',
        work: 'Place des femmes dans la mafia et l’anti mafia',
        sourceUrl: 'https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Wikiconcours/septembre_2024/R%C3%A9sultats',
      },
      {
        title: 'Deuxième — Prix par article',
        event: 'Wikiconcours septembre 2024 (Wikipédia en français)',
        work: 'Place des femmes dans la mafia et l’anti mafia',
        sourceUrl: 'https://fr.wikipedia.org/wiki/Place_des_femmes_dans_la_mafia_et_l%27anti_mafia',
      },
    ],
    diffPublications: cache.diffPublications ?? [],
    campaignHashtags: analysis.campaignHashtags ?? [],
  };

  fs.writeFileSync(REPORT_FILE, JSON.stringify(report, null, 2), 'utf-8');
  console.log(`✓ Rapport de profil consolidé -> ${REPORT_FILE}`);
}

const isDirectRun = process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]));
if (isDirectRun) {
  generateProfileReport();
}
