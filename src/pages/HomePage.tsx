import React from 'react';
import { ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import {
  EDITORIAL_SIGNATURE,
  FOUR_AXES,
  PROJECTS_DATA,
  PUBLICATIONS_CATALOG,
  VERIFIED_IDENTITY,
  VERIFIED_ORGANIZATIONS,
} from '../data/portfolioData';
import type { WikimediaApiPayload } from '../types/portfolio';
import { MediaFrame } from '../components/MediaFrame';
import { KeyFiguresShowcase } from '../components/KeyFiguresShowcase';

interface HomePageProps {
  onNavigate: (path: string) => void;
  wikiData: WikimediaApiPayload | null;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, wikiData }) => {
  const stats = wikiData?.report?.verifiedStats;
  const totalEdits = stats?.totalGlobalEdits;
  const activeWikis = stats?.activeWikisCount;
  const createdFr = stats?.createdArticlesFrSampled;
  const createdFon = stats?.createdArticlesFonSampled;
  const recentFrArticles = wikiData?.analysis?.createdArticlesFr?.slice(0, 6) ?? [];

  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured).slice(0, 4);
  const recentPublications = PUBLICATIONS_CATALOG.slice(0, 3);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative border-b border-[#142D29]/12 bg-[#F5F2EA] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#BB8955]">
                  {VERIFIED_IDENTITY.roleLine} · {VERIFIED_IDENTITY.country}
                </p>

                <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.06] text-[#142D29] [text-wrap:balance]">
                  ABDEL KARIM
                </h1>

                <p className="mt-5 font-display text-xl sm:text-2xl font-medium text-[#142D29]/90 leading-snug max-w-2xl [text-wrap:balance]">
                  {EDITORIAL_SIGNATURE}
                </p>

                <p className="mt-6 text-base text-[#262B29]/85 leading-[1.7] max-w-2xl">
                  Biogéographe béninois et contributeur engagé dans le mouvement Wikimédia sous le
                  pseudonyme <span className="font-semibold text-[#142D29]">Chado07</span>, je
                  m’investis dans la valorisation des connaissances scientifiques, le renforcement
                  des capacités des communautés et la promotion de l’inclusion numérique, de la
                  justice climatique et des enjeux environnementaux. À travers des initiatives
                  collaboratives et des programmes internationaux, je contribue à rendre les savoirs
                  plus accessibles, mieux sourcés et davantage représentatifs de la diversité des
                  réalités africaines.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/projets')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#142D29] hover:bg-[#1E403A] transition-colors cursor-pointer"
                >
                  <span>Explorer mes projets</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#142D29] bg-[#FFFFFF] border border-[#142D29]/25 hover:border-[#142D29] transition-colors cursor-pointer"
                >
                  <span>Me contacter</span>
                </button>
              </div>
            </div>

            {/* Right Column: Authentic Portrait + Topographic Composition */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 bg-[#DCE7DF]/45 border border-[#142D29]/15 p-5 sm:p-6 flex flex-col justify-between">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#142D29]/10 mb-4 bg-[#F5F2EA]">
                  <img
                    src={VERIFIED_IDENTITY.heroAtlasUrl}
                    alt="Relevé cartographique et topographique de l’Afrique de l’Ouest"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-5">
                    <div className="aspect-[3/4] w-full overflow-hidden border border-[#142D29]/15 bg-[#FFFFFF]">
                      <img
                        src={VERIFIED_IDENTITY.portraitUrl}
                        alt="Portrait officiel d’Abdel KARIM (Chado07)"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-[52%_18%]"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-7 flex flex-col justify-center">
                    <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#BB8955]">
                      <span>Identité</span>
                      <span
                        aria-hidden="true"
                        className="inline-block h-[1px] w-7 bg-[#BB8955]/65"
                      />
                    </p>
                    <p className="mt-1.5 font-display text-base font-semibold text-[#142D29]">
                      Rachad Abdel KARIM
                    </p>
                    <p className="mt-1 text-xs text-[#262B29]/75 leading-relaxed">
                      Wikimédien en résidence Code for Africa / AWA (2025) · Boursier AWA Digitalise
                      Youth (2026) · Mentor Africa Wiki Women
                    </p>
                    <a
                      href={VERIFIED_IDENTITY.portraitSource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs text-[#142D29]/75 hover:text-[#142D29] underline underline-offset-4"
                    >
                      <span>{VERIFIED_IDENTITY.portraitAttribution}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION CHIFFRES CLÉS (Editorial transition showcase) */}
      <section className="border-b border-[#142D29]/12 bg-[#FFFFFF]">
        <KeyFiguresShowcase
          totalEdits={totalEdits}
          activeWikis={activeWikis}
          createdFr={createdFr}
          createdFon={createdFon}
        />
      </section>

      {/* SECTION PRÉSENTATION — 4 AXES */}
      <section className="py-16 lg:py-20 border-b border-[#142D29]/12 bg-[#F5F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
              Positionnement multidisciplinaire
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142D29] [text-wrap:balance]">
              Entre sciences, connaissance libre et engagement.
            </h2>
            <p className="mt-4 text-base text-[#262B29]/80 leading-relaxed">
              Un parcours articulant rigueur scientifique en biogéographie, production documentaire
              vérifiable et transmission pédagogique auprès des communautés francophones.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {FOUR_AXES.map((axis) => (
              <article
                key={axis.index}
                className="bg-[#FFFFFF] border border-[#142D29]/12 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-tabular text-sm font-semibold text-[#BB8955]">
                      {axis.index}.
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#142D29]">{axis.title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-[#262B29]/80 leading-relaxed">{axis.summary}</p>
                </div>
                <ul className="mt-6 pt-5 border-t border-[#142D29]/10 space-y-2 text-xs text-[#262B29]/80">
                  {axis.points.map((pt) => (
                    <li key={pt} className="leading-relaxed">
                      — {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION PROJETS À LA UNE */}
      <section className="py-16 lg:py-20 border-b border-[#142D29]/12 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
                Programmes & réalisations
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142D29]">
                Projets à la une
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projets')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142D29] hover:text-[#BB8955] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Voir tous les projets</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="bg-[#F5F2EA]/65 border border-[#142D29]/12 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt}
                    credit={project.imageCredit}
                    aspectClass="aspect-[16/10]"
                    imgClassName={
                      project.slug === 'awa-digitalise-youth-2026'
                        ? 'object-contain object-center bg-[#FFFFFF] p-2'
                        : 'object-cover'
                    }
                    className="p-4 pb-0"
                  />
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#262B29]/70">
                      <span className="font-semibold text-[#BB8955]">{project.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.period}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#142D29]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-[#142D29]/80">
                      Rôle : {project.role}
                    </p>
                    <p className="mt-3 text-sm text-[#262B29]/80 leading-relaxed">
                      {project.summary}
                    </p>
                    <p className="mt-4 pt-3 border-t border-[#142D29]/10 text-xs text-[#262B29]/80 leading-relaxed">
                      <span className="font-semibold text-[#142D29]">Résultat clé : </span>
                      {project.individualResults[0]}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/projets/${project.slug}`)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#142D29] hover:text-[#BB8955] transition-colors cursor-pointer"
                  >
                    <span>Découvrir le projet</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION EXPERTISES & CONTRIBUTIONS WIKIMEDIA */}
      <section className="py-16 lg:py-20 border-b border-[#142D29]/12 bg-[#DCE7DF]/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Expertises summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
              Domaines d’intervention
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142D29]">
              Expertises & méthodologie
            </h2>
            <p className="mt-4 text-sm text-[#262B29]/80 leading-relaxed">
              Une pratique transversale combinant analyse géographique, structuration encyclopédique
              et accompagnement pédagogique de terrain.
            </p>

            <div className="mt-6 space-y-4">
              {[
                {
                  title: 'Géosciences & biogéographie',
                  desc: 'Documentation des écosystèmes, plantes, parcs nationaux et enjeux environnementaux.',
                },
                {
                  title: 'Écosystème Wikimedia',
                  desc: 'Wikipédia (fr/fon), Wikidata, Wikimedia Commons, Wikiquote et Wikinews.',
                },
                {
                  title: 'Formation & mentorat',
                  desc: 'Ateliers présentiels, webinaires internationaux et supports pédagogiques libres.',
                },
                {
                  title: 'Inclusion & citoyenneté numérique',
                  desc: 'Représentation des femmes, justice climatique, droits humains et vérification des sources.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-[#FFFFFF] border border-[#142D29]/12 p-4">
                  <h3 className="font-display text-sm font-bold text-[#142D29]">{item.title}</h3>
                  <p className="mt-1 text-xs text-[#262B29]/75 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/expertises')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#142D29] hover:text-[#BB8955] transition-colors cursor-pointer"
            >
              <span>Explorer le détail des expertises</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Contributions & Distinctions */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#142D29]/12 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 border-b border-[#142D29]/10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
                  Activité Wikimedia vérifiée
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#142D29]">
                  Contributions & distinctions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/contributions')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D29] hover:text-[#BB8955] transition-colors cursor-pointer"
              >
                <span>Statistiques complètes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Distinction Wikiconcours */}
            <div className="mt-5 p-4 bg-[#F5F2EA] border border-[#142D29]/12 flex items-start gap-3">
              <Award className="w-5 h-5 text-[#BB8955] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#142D29]">
                  Wikiconcours septembre 2024 — Vainqueur Prix par équipe (Équipe 14) &amp; 2e Prix
                  par article
                </p>
                <p className="mt-1 text-xs text-[#262B29]/80">
                  Distinction décernée avec les félicitations du jury pour l’article encyclopédique{' '}
                  <em>« Place des femmes dans la mafia et l’anti mafia »</em>.
                </p>
              </div>
            </div>

            {/* Platform table */}
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#142D29]/15 text-xs text-[#262B29]/65">
                    <th className="py-2.5 font-semibold">Projet Wikimedia</th>
                    <th className="py-2.5 font-semibold text-right">Modifications</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#142D29]/8 text-sm">
                  {(wikiData?.report?.verifiedStats?.platforms ?? []).slice(0, 6).map((plat) => (
                    <tr key={plat.wiki}>
                      <td className="py-2.5 font-medium text-[#142D29]">{plat.label}</td>
                      <td className="py-2.5 text-right font-mono-tabular text-[#142D29]">
                        {plat.editcount.toLocaleString('fr-FR')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {recentFrArticles.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#142D29]/10">
                <p className="text-xs font-semibold text-[#142D29] mb-3">
                  Articles récents créés sur Wikipédia en français
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {recentFrArticles.map((art) => (
                    <a
                      key={art.title + art.timestamp}
                      href={`https://fr.wikipedia.org/wiki/${encodeURIComponent(art.title.replace(/ /g, '_'))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-3 py-2 text-xs bg-[#F5F2EA]/70 hover:bg-[#DCE7DF]/50 border border-[#142D29]/10 text-[#142D29] transition-colors"
                    >
                      <span className="truncate font-medium">{art.title}</span>
                      <span className="font-mono-tabular text-[#262B29]/60 shrink-0">
                        {art.timestamp.slice(0, 10)}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION PUBLICATIONS RÉCENTES */}
      <section className="py-16 lg:py-20 border-b border-[#142D29]/12 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
                Récits & analyses
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#142D29]">
                Publications récentes sur Wikimedia Diff
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/publications')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142D29] hover:text-[#BB8955] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>Consulter toutes les publications</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentPublications.map((pub) => (
              <article
                key={pub.id}
                className="bg-[#F5F2EA]/60 border border-[#142D29]/12 flex flex-col justify-between p-5"
              >
                <div>
                  <MediaFrame
                    src={pub.image}
                    alt={pub.imageAlt}
                    aspectClass={
                      pub.image.includes('Chado07_AWA_Fellow_2026')
                        ? 'aspect-[16/9] md:aspect-[4/3]'
                        : 'aspect-[4/3]'
                    }
                    imgClassName={
                      pub.image.includes('Chado07_AWA_Fellow_2026')
                        ? 'object-contain object-center bg-[#FFFFFF] p-1.5'
                        : 'object-cover'
                    }
                  />
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#262B29]/65">
                    <span>{pub.source}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{pub.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#142D29] leading-snug">
                    {pub.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#262B29]/80 leading-relaxed">{pub.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#142D29]/10">
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D29] hover:text-[#BB8955] transition-colors"
                  >
                    <span>Lire sur {pub.source}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION COLLABORATIONS DOCUMENTÉES */}
      <section className="py-16 border-b border-[#142D29]/12 bg-[#F5F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
              Écosystème partenaire
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#142D29]">
              Organisations et communautés documentées
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VERIFIED_ORGANIZATIONS.map((org) => (
              <a
                key={org.name}
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FFFFFF] border border-[#142D29]/12 p-5 hover:border-[#BB8955] transition-colors flex items-start justify-between gap-3"
              >
                <div>
                  <h3 className="font-display text-sm font-bold text-[#142D29]">{org.name}</h3>
                  <p className="mt-1 text-xs text-[#262B29]/75 leading-relaxed">{org.relation}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#142D29]/50 shrink-0 mt-0.5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION CONTACT CALLOUT */}
      <section className="py-16 lg:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#142D29] text-[#F5F2EA] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
                Collaborations & interventions
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] [text-wrap:balance]">
                Construire des initiatives de savoir libre, de formation et d’inclusion documentée.
              </h2>
              <p className="mt-3 text-sm text-[#DCE7DF]/90 max-w-2xl leading-relaxed">
                Disponible pour des partenariats institutionnels, ateliers Wikimedia, interventions
                en géographie et projets d’inclusion numérique en Afrique francophone et à
                l’international.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#142D29] bg-[#F5F2EA] hover:bg-[#DCE7DF] transition-colors cursor-pointer"
              >
                <span>Prendre contact</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
