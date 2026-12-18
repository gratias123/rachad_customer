export type RoutePath =
  | '/'
  | '/a-propos'
  | '/expertises'
  | '/projets'
  | '/contributions'
  | '/publications'
  | '/formations'
  | '/contact';

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | 'Inclusion & Climat'
    | 'Citoyenneté numérique'
    | 'Formation & Mentorat'
    | 'Savoir libre & Sciences';
  period: string;
  year: '2026' | '2025' | '2024';
  organization: string;
  role: string;
  summary: string;
  presentation: string;
  context: string;
  objectives: string[];
  actions: string[];
  methodology: string;
  individualResults: string[];
  collectiveResults: string[];
  image: string;
  imageAlt: string;
  imageCredit: string;
  documents: Array<{ label: string; url: string }>;
  externalLinks: Array<{ label: string; url: string }>;
  featured?: boolean;
}

export interface PublicationItem {
  id: string;
  title: string;
  date: string;
  category:
    | 'Articles & Récits Diff'
    | 'Rapports & Bilans'
    | 'Supports pédagogiques PDF'
    | 'Analyses & Réflexions';
  source: string;
  project: string;
  summary: string;
  url: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  format: string;
  audience: string;
  objectives: string[];
  skillsCovered: string[];
  supportLabel?: string;
  supportUrl?: string;
  documentedResults: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
}

export interface TimelineEntry {
  year: '2024' | '2025' | '2026';
  period: string;
  title: string;
  organization: string;
  description: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface WikimediaApiPayload {
  ok: boolean;
  report: {
    generatedAt: string;
    identity: {
      professionalName: string;
      fullNameVariants: string[];
      wikimediaUsername: string;
      country: string;
      verifiedTitle: string;
      publicEmail: string;
      linkedinUrl: string;
      editorialSignature: string;
    };
    verifiedStats: {
      totalGlobalEdits: number;
      activeWikisCount: number;
      registrationDate: string;
      platforms: Array<{
        wiki: string;
        label: string;
        domain: string;
        editcount: number;
        groups: string[];
        registration: string;
      }>;
      commonsFilesSampled: number;
      diffArticlesCount: number;
      createdArticlesFrSampled: number;
      createdArticlesFonSampled: number;
    };
    distinctions: Array<{
      title: string;
      event: string;
      work: string;
      sourceUrl: string;
    }>;
    diffPublications: Array<{
      title: string;
      url: string;
      date: string;
      author: string;
      excerpt: string;
      category: string;
      source: string;
    }>;
    campaignHashtags: Array<{ hashtag: string; count: number }>;
  };
  analysis: {
    analyzedAt: string;
    sourceSyncedAt: string;
    totalGlobalEdits: number;
    activeWikisCount: number;
    yearlyDistributionFromSample: Array<{ year: string; count: number }>;
    campaignHashtags: Array<{ hashtag: string; count: number }>;
    createdArticlesFrCount: number;
    createdArticlesFr: Array<{
      title: string;
      timestamp: string;
      comment: string;
      size: number;
    }>;
    createdArticlesFonCount: number;
    createdArticlesFon: Array<{
      title: string;
      timestamp: string;
      comment: string;
      size: number;
    }>;
  };
  commons: {
    syncedAt: string;
    totalFetchedFiles: number;
    mimeBreakdown: Record<string, number>;
    pdfs: Array<{
      name: string;
      title: string;
      descriptionUrl: string;
      description: string;
      licenseShortName: string;
      timestamp: string;
    }>;
    featuredPhotos: Array<{
      name: string;
      title: string;
      localPath: string;
      descriptionUrl: string;
      description: string;
      artist: string;
      licenseShortName: string;
      width: number;
      height: number;
      timestamp: string;
    }>;
  } | null;
}
