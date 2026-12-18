import React from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { TRAININGS_DATA } from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';

interface TrainingsPageProps {
  onNavigate: (path: string) => void;
}

export const TrainingsPage: React.FC<TrainingsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F5F2EA]">
      <section className="bg-[#FFFFFF] border-b border-[#142D29]/12 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
            Transmission &amp; renforcement des capacités
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#142D29]">
            Formations &amp; interventions
          </h1>
          <p className="mt-4 text-base text-[#262B29]/80 max-w-3xl leading-relaxed">
            Ateliers présentiels au Bénin (Abomey-Calavi, Tanguiéta), webinaires internationaux et
            programmes de mentorat animés pour l’African Wikipedian Alliance, Code for Africa et
            Africa Wiki Women.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {TRAININGS_DATA.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFFFFF] border border-[#142D29]/12 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-5">
                <MediaFrame
                  src={item.image}
                  alt={item.imageAlt}
                  credit={item.imageCredit}
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#262B29]/70">
                    <span className="font-semibold text-[#BB8955]">{item.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{item.date}</span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-bold text-[#142D29]">
                    {item.title}
                  </h2>

                  <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#F5F2EA]/75 border border-[#142D29]/10 p-4">
                    <div>
                      <dt className="font-semibold text-[#142D29]">Format</dt>
                      <dd className="mt-1 text-[#262B29]/80 leading-relaxed">{item.format}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#142D29]">Public accompagné</dt>
                      <dd className="mt-1 text-[#262B29]/80 leading-relaxed">{item.audience}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#142D29]">
                        Objectifs pédagogiques
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-xs text-[#262B29]/80 leading-relaxed">
                        {item.objectives.map((obj) => (
                          <li key={obj}>— {obj}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-display text-sm font-bold text-[#142D29]">
                        Compétences abordées
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-xs text-[#262B29]/80 leading-relaxed">
                        {item.skillsCovered.map((sk) => (
                          <li key={sk}>— {sk}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="mt-5 pt-4 border-t border-[#142D29]/10 text-xs text-[#262B29]/85 leading-relaxed">
                    <strong className="text-[#142D29]">Résultats documentés : </strong>
                    {item.documentedResults}
                  </p>
                </div>

                {item.supportUrl && (
                  <div className="mt-5">
                    <a
                      href={item.supportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#142D29] hover:text-[#BB8955]"
                    >
                      <FileText className="w-4 h-4 text-[#BB8955]" />
                      <span>{item.supportLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 bg-[#142D29] text-[#F5F2EA] p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[#FFFFFF]">
              Organiser un atelier ou une formation Wikimedia ?
            </h2>
            <p className="mt-1 text-sm text-[#DCE7DF]/85">
              Disponible pour des formations francophones (Wikipédia, Wikidata, Commons) et des
              interventions thématiques.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#142D29] bg-[#F5F2EA] hover:bg-[#DCE7DF] transition-colors cursor-pointer shrink-0"
          >
            <span>Solliciter une intervention</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
