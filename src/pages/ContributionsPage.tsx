import React, { useState } from 'react';
import { ArrowUpRight, Award } from 'lucide-react';
import type { WikimediaApiPayload } from '../types/portfolio';
import { MediaFrame } from '../components/MediaFrame';

interface ContributionsPageProps {
  wikiData: WikimediaApiPayload | null;
  loading: boolean;
}

export const ContributionsPage: React.FC<ContributionsPageProps> = ({ wikiData, loading }) => {
  const [articleTab, setArticleTab] = useState<'frwiki' | 'fonwiki'>('frwiki');

  if (loading && !wikiData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <p className="text-sm text-[#262B29]/75">
          Chargement des statistiques Wikimedia en cache…
        </p>
      </div>
    );
  }

  const stats = wikiData?.report?.verifiedStats;
  const analysis = wikiData?.analysis;
  const commons = wikiData?.commons;

  const syncedDate = analysis?.sourceSyncedAt
    ? new Date(analysis.sourceSyncedAt).toLocaleString('fr-FR', {
        dateStyle: 'long',
        timeStyle: 'short',
      })
    : 'Non disponible';

  const maxEditCount = Math.max(
    ...(stats?.platforms.map((p) => p.editcount) ?? [1]),
    1
  );

  return (
    <div className="bg-[#F5F2EA]">
      <section className="bg-[#FFFFFF] border-b border-[#142D29]/12 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
            Données API Wikimedia vérifiées
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#142D29]">
            Contributions &amp; métriques Wikimedia
          </h1>
          <p className="mt-4 text-base text-[#262B29]/80 max-w-3xl leading-relaxed">
            Données issues des API officielles MediaWiki (<code>globaluserinfo</code>,{' '}
            <code>usercontribs</code>, <code>allimages</code>) pour le compte{' '}
            <strong className="text-[#142D29]">Chado07</strong>. Les modifications ne sont jamais
            confondues avec les créations d’articles.
          </p>
          <p className="mt-3 font-mono-tabular text-xs text-[#262B29]/65">
            Dernière synchronisation du cache : {syncedDate}
          </p>
        </div>
      </section>

      {/* Summary metrics */}
      <section className="border-b border-[#142D29]/12 bg-[#DCE7DF]/35 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6">
            <p className="font-mono-tabular text-3xl font-bold text-[#142D29]">
              {stats?.totalGlobalEdits?.toLocaleString('fr-FR') ?? '—'}
            </p>
            <p className="mt-2 text-sm font-semibold text-[#142D29]">
              Modifications globales
            </p>
            <p className="mt-1 text-xs text-[#262B29]/70">
              Sur {stats?.activeWikisCount ?? '—'} projets Wikimedia actifs
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6">
            <p className="font-mono-tabular text-3xl font-bold text-[#142D29]">
              {stats?.createdArticlesFrSampled?.toLocaleString('fr-FR') ?? '—'}
            </p>
            <p className="mt-2 text-sm font-semibold text-[#142D29]">
              Articles créés (Wikipédia fr)
            </p>
            <p className="mt-1 text-xs text-[#262B29]/70">
              Espace encyclopédique principal (drapeau <code>new</code>)
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6">
            <p className="font-mono-tabular text-3xl font-bold text-[#142D29]">
              {stats?.createdArticlesFonSampled?.toLocaleString('fr-FR') ?? '—'}
            </p>
            <p className="mt-2 text-sm font-semibold text-[#142D29]">
              Articles créés (Wikipédia fon)
            </p>
            <p className="mt-1 text-xs text-[#262B29]/70">
              Contribution majeure en langue nationale béninoise
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6">
            <p className="font-mono-tabular text-3xl font-bold text-[#142D29]">
              {commons?.totalFetchedFiles ? `${commons.totalFetchedFiles}+` : '—'}
            </p>
            <p className="mt-2 text-sm font-semibold text-[#142D29]">
              Fichiers Commons indexés
            </p>
            <p className="mt-1 text-xs text-[#262B29]/70">
              Photos, vidéos WebM, audios WAV et supports PDF
            </p>
          </div>
        </div>
      </section>

      {/* Platforms & Yearly activity */}
      <section className="py-14 border-b border-[#142D29]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#142D29]/12 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#142D29]">
              Répartition par plateforme Wikimedia
            </h2>
            <p className="mt-1 text-xs text-[#262B29]/70">
              Compteurs officiels <code>editcount</code> et droits techniques attribués.
            </p>

            <div className="mt-6 space-y-5">
              {(stats?.platforms ?? []).map((p) => {
                const widthPct = Math.max(4, Math.round((p.editcount / maxEditCount) * 100));
                return (
                  <div key={p.wiki} className="pb-4 border-b border-[#142D29]/8 last:border-b-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <a
                          href={`https://${p.domain}/wiki/Special:Contributions/Chado07`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display text-sm font-bold text-[#142D29] hover:text-[#BB8955] inline-flex items-center gap-1"
                        >
                          <span>{p.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        <span className="ml-2 text-xs text-[#262B29]/60">
                          {p.groups
                            .filter((g) => g !== 'user' && g !== 'autoconfirmed')
                            .join(' · ') || 'autoconfirmed'}
                        </span>
                      </div>
                      <span className="font-mono-tabular text-sm font-semibold text-[#142D29]">
                        {p.editcount.toLocaleString('fr-FR')} modif.
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full bg-[#F5F2EA]">
                      <div
                        className="h-full bg-[#142D29]"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6">
              <h2 className="font-display text-lg font-bold text-[#142D29]">
                Activité annuelle mesurée
              </h2>
              <p className="mt-1 text-xs text-[#262B29]/70">
                Sur les 7 plateformes principales synchronisées.
              </p>
              <div className="mt-4 space-y-3">
                {(analysis?.yearlyDistributionFromSample ?? []).map((yr) => (
                  <div
                    key={yr.year}
                    className="flex items-center justify-between py-2 border-b border-[#142D29]/8 last:border-b-0"
                  >
                    <span className="font-mono-tabular text-sm font-semibold text-[#142D29]">
                      {yr.year}
                    </span>
                    <span className="font-mono-tabular text-sm text-[#262B29]/85">
                      {yr.count.toLocaleString('fr-FR')} contributions
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6">
              <h2 className="font-display text-lg font-bold text-[#142D29]">
                Campagnes &amp; hashtags relevés
              </h2>
              <p className="mt-1 text-xs text-[#262B29]/70">
                Extraits directement des résumés de modification.
              </p>
              <div className="mt-4 space-y-2">
                {(analysis?.campaignHashtags ?? []).slice(0, 10).map((tag) => (
                  <div
                    key={tag.hashtag}
                    className="flex items-center justify-between text-xs py-1.5 border-b border-[#142D29]/8 last:border-b-0"
                  >
                    <span className="font-mono-tabular font-semibold text-[#142D29]">
                      {tag.hashtag}
                    </span>
                    <span className="font-mono-tabular text-[#262B29]/75">{tag.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#142D29] text-[#F5F2EA] p-6">
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#BB8955] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#FFFFFF]">
                    Wikiconcours septembre 2024
                  </h3>
                  <p className="mt-1.5 text-xs text-[#DCE7DF]/85 leading-relaxed">
                    Vainqueur Prix par équipe (Équipe 14) et 2e Prix par article pour « Place des
                    femmes dans la mafia et l’anti mafia ».
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Created Articles Explorer */}
      <section className="py-14 border-b border-[#142D29]/12 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-[#142D29]/12">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#142D29]">
                Échantillon d’articles créés vérifiés
              </h2>
              <p className="mt-1 text-xs text-[#262B29]/75">
                Liens directs vers les articles encyclopédiques créés par Chado07.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#F5F2EA] border border-[#142D29]/12">
              <button
                type="button"
                onClick={() => setArticleTab('frwiki')}
                className={`px-3.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                  articleTab === 'frwiki'
                    ? 'bg-[#142D29] text-[#FFFFFF]'
                    : 'text-[#262B29]/75 hover:text-[#142D29]'
                }`}
              >
                Wikipédia en français ({analysis?.createdArticlesFrCount ?? 0})
              </button>
              <button
                type="button"
                onClick={() => setArticleTab('fonwiki')}
                className={`px-3.5 py-1.5 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                  articleTab === 'fonwiki'
                    ? 'bg-[#142D29] text-[#FFFFFF]'
                    : 'text-[#262B29]/75 hover:text-[#142D29]'
                }`}
              >
                Wikipédia en fon ({analysis?.createdArticlesFonCount ?? 0})
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(articleTab === 'frwiki'
              ? analysis?.createdArticlesFr ?? []
              : analysis?.createdArticlesFon ?? []
            )
              .slice(0, 18)
              .map((art) => {
                const domain =
                  articleTab === 'frwiki' ? 'fr.wikipedia.org' : 'fon.wikipedia.org';
                return (
                  <a
                    key={art.title + art.timestamp}
                    href={`https://${domain}/wiki/${encodeURIComponent(art.title.replace(/ /g, '_'))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#F5F2EA]/60 hover:bg-[#DCE7DF]/45 border border-[#142D29]/12 p-4 flex flex-col justify-between transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-[#142D29] leading-snug">
                        {art.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#142D29]/50 shrink-0" />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-[#262B29]/65 font-mono-tabular">
                      <span>{art.timestamp.slice(0, 10)}</span>
                      <span>{art.size.toLocaleString('fr-FR')} o</span>
                    </div>
                  </a>
                );
              })}
          </div>
        </div>
      </section>

      {/* Commons Media Gallery */}
      {commons && commons.featuredPhotos.length > 0 && (
        <section className="py-14 bg-[#F5F2EA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-[#142D29]/12">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#142D29]">
                  Médiathèque Wikimedia Commons
                </h2>
                <p className="mt-1 text-xs text-[#262B29]/75">
                  Sélection de photographies téléversées par Chado07 (avec mentions de licence).
                </p>
              </div>
              <a
                href="https://commons.wikimedia.org/wiki/Special:ListFiles/Chado07"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D29] hover:text-[#BB8955]"
              >
                <span>Voir les {commons.totalFetchedFiles}+ fichiers sur Commons</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {commons.featuredPhotos.slice(0, 6).map((photo) => (
                <a
                  key={photo.name}
                  href={photo.descriptionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FFFFFF] border border-[#142D29]/12 p-4 hover:border-[#BB8955] transition-colors"
                >
                  <MediaFrame
                    src={photo.localPath}
                    alt={photo.description || photo.name}
                    credit={`${photo.artist} · ${photo.licenseShortName}`}
                    aspectClass="aspect-[4/3]"
                  />
                  <p className="mt-2 text-xs font-semibold text-[#142D29] truncate">
                    {photo.description || photo.name.replace(/_/g, ' ')}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
