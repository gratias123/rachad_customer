import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { MediaFrame } from '../components/MediaFrame';

interface ProjectsPageProps {
  selectedSlug?: string | null;
  onNavigate: (path: string) => void;
}

const CATEGORIES: Array<'Tous' | ProjectItem['category']> = [
  'Tous',
  'Inclusion & Climat',
  'Citoyenneté numérique',
  'Formation & Mentorat',
  'Savoir libre & Sciences',
];

const YEARS: Array<'Toutes périodes' | '2026' | '2025' | '2024'> = [
  'Toutes périodes',
  '2026',
  '2025',
  '2024',
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ selectedSlug, onNavigate }) => {
  const [categoryFilter, setCategoryFilter] = useState<'Tous' | ProjectItem['category']>('Tous');
  const [yearFilter, setYearFilter] = useState<'Toutes périodes' | '2026' | '2025' | '2024'>(
    'Toutes périodes'
  );

  if (selectedSlug) {
    const project = PROJECTS_DATA.find((p) => p.slug === selectedSlug);
    if (!project) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-[#142D29]">Projet introuvable</h1>
          <button
            type="button"
            onClick={() => onNavigate('/projets')}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#142D29] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à la bibliothèque de projets</span>
          </button>
        </div>
      );
    }

    return (
      <div className="bg-[#F5F2EA]">
        <section className="bg-[#FFFFFF] border-b border-[#142D29]/12 py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('/projets')}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#142D29]/75 hover:text-[#142D29] mb-6 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour aux projets</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#262B29]/70">
              <span className="font-semibold text-[#BB8955]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.organization}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{project.period}</span>
            </div>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#142D29] [text-wrap:balance]">
              {project.title}
            </h1>
            <p className="mt-3 text-sm font-semibold text-[#142D29]/85">
              Rôle personnel : {project.role}
            </p>

            <div className="mt-8">
              <MediaFrame
                src={project.image}
                alt={project.imageAlt}
                credit={project.imageCredit}
                aspectClass="aspect-[16/9]"
              />
            </div>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-10">
              <div>
                <h2 className="font-display text-xl font-bold text-[#142D29]">Présentation</h2>
                <p className="mt-3 text-base text-[#262B29]/85 leading-relaxed">
                  {project.presentation}
                </p>
              </div>

              <div className="pt-6 border-t border-[#142D29]/12">
                <h2 className="font-display text-xl font-bold text-[#142D29]">Contexte</h2>
                <p className="mt-3 text-base text-[#262B29]/85 leading-relaxed">
                  {project.context}
                </p>
              </div>

              <div className="pt-6 border-t border-[#142D29]/12">
                <h2 className="font-display text-xl font-bold text-[#142D29]">Objectifs</h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#262B29]/85 leading-relaxed">
                  {project.objectives.map((obj) => (
                    <li key={obj}>— {obj}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#142D29]/12">
                <h2 className="font-display text-xl font-bold text-[#142D29]">
                  Actions réalisées &amp; méthodologie
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#262B29]/85 leading-relaxed">
                  {project.actions.map((act) => (
                    <li key={act}>— {act}</li>
                  ))}
                </ul>
                <p className="mt-4 bg-[#FFFFFF] border border-[#142D29]/12 p-4 text-sm text-[#262B29]/80 leading-relaxed">
                  <strong className="text-[#142D29]">Méthodologie : </strong>
                  {project.methodology}
                </p>
              </div>

              <div className="pt-6 border-t border-[#142D29]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-5">
                  <h3 className="font-display text-base font-bold text-[#142D29]">
                    Résultats individuels vérifiés
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs text-[#262B29]/85 leading-relaxed">
                    {project.individualResults.map((res) => (
                      <li key={res}>— {res}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#DCE7DF]/45 border border-[#142D29]/12 p-5">
                  <h3 className="font-display text-base font-bold text-[#142D29]">
                    Résultats collectifs de cohorte
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs text-[#262B29]/85 leading-relaxed">
                    {project.collectiveResults.map((res) => (
                      <li key={res}>— {res}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#142D29]">
                  Documents &amp; sources
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.documents.map((doc) => (
                    <li key={doc.url}>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-2 text-xs font-medium text-[#142D29] hover:text-[#BB8955]"
                      >
                        <FileText className="w-4 h-4 shrink-0 mt-0.5 text-[#BB8955]" />
                        <span>{doc.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>

                {project.externalLinks.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#142D29]/10">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#262B29]/70">
                      Liens externes vérifiés
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {project.externalLinks.map((ext) => (
                        <li key={ext.url}>
                          <a
                            href={ext.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D29] hover:text-[#BB8955]"
                          >
                            <span>{ext.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </section>
      </div>
    );
  }

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    const matchCategory = categoryFilter === 'Tous' || p.category === categoryFilter;
    const matchYear = yearFilter === 'Toutes périodes' || p.year === yearFilter;
    return matchCategory && matchYear;
  });

  return (
    <div className="bg-[#F5F2EA]">
      <section className="bg-[#FFFFFF] border-b border-[#142D29]/12 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
            Bibliothèque de réalisations
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#142D29]">
            Projets &amp; initiatives
          </h1>
          <p className="mt-4 text-base text-[#262B29]/80 max-w-2xl leading-relaxed">
            Documentation détaillée des programmes, bourses, mentorats et campagnes éditoriales,
            distinguant systématiquement les actions individuelles des réalisations collectives.
          </p>

          {/* Filters */}
          <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-6 border-t border-[#142D29]/10">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    categoryFilter === cat
                      ? 'bg-[#142D29] text-[#FFFFFF]'
                      : 'bg-[#F5F2EA] text-[#262B29]/80 hover:text-[#142D29] border border-[#142D29]/12'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#F5F2EA] border border-[#142D29]/12 self-start">
              {YEARS.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setYearFilter(yr)}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    yearFilter === yr
                      ? 'bg-[#FFFFFF] text-[#142D29] shadow-xs'
                      : 'text-[#262B29]/70 hover:text-[#142D29]'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-12 text-center">
              <p className="text-base font-medium text-[#142D29]">
                Aucun projet ne correspond à cette combinaison de filtres.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter('Tous');
                  setYearFilter('Toutes périodes');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-[#FFFFFF] bg-[#142D29] cursor-pointer"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.slug}
                  className="bg-[#FFFFFF] border border-[#142D29]/12 flex flex-col justify-between"
                >
                  <div>
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt}
                      credit={project.imageCredit}
                      aspectClass="aspect-[4/3]"
                      className="p-4 pb-0"
                    />
                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#262B29]/70">
                        <span className="font-semibold text-[#BB8955]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{project.period}</span>
                      </div>
                      <h2 className="mt-2 font-display text-xl font-bold text-[#142D29]">
                        {project.title}
                      </h2>
                      <p className="mt-1.5 text-xs font-medium text-[#142D29]/75">
                        {project.organization}
                      </p>
                      <p className="mt-3 text-sm text-[#262B29]/80 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-4 border-t border-[#142D29]/8">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/projets/${project.slug}`)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#142D29] hover:text-[#BB8955] transition-colors cursor-pointer"
                    >
                      <span>Consulter la fiche complète</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
