import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PUBLICATIONS_CATALOG } from '../data/portfolioData';
import type { PublicationItem, WikimediaApiPayload } from '../types/portfolio';
import { MediaFrame } from '../components/MediaFrame';

interface PublicationsPageProps {
  wikiData: WikimediaApiPayload | null;
}

const CATEGORIES: Array<'Toutes' | PublicationItem['category']> = [
  'Toutes',
  'Articles & Récits Diff',
  'Rapports & Bilans',
  'Supports pédagogiques PDF',
  'Analyses & Réflexions',
];

export const PublicationsPage: React.FC<PublicationsPageProps> = ({ wikiData }) => {
  const [selectedCategory, setSelectedCategory] = useState<'Toutes' | PublicationItem['category']>(
    'Toutes'
  );

  const filtered =
    selectedCategory === 'Toutes'
      ? PUBLICATIONS_CATALOG
      : PUBLICATIONS_CATALOG.filter((p) => p.category === selectedCategory);

  const extraCommonsPdfs = (wikiData?.commons?.pdfs ?? []).filter(
    (pdf) => !PUBLICATIONS_CATALOG.some((pub) => pub.url === pdf.descriptionUrl)
  );

  return (
    <div className="bg-[#F5F2EA]">
      <section className="bg-[#FFFFFF] border-b border-[#142D29]/12 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
            Bibliothèque éditoriale
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#142D29]">
            Publications &amp; ressources pédagogiques
          </h1>
          <p className="mt-4 text-base text-[#262B29]/80 max-w-3xl leading-relaxed">
            Articles originaux publiés sur <strong>Wikimedia Diff</strong> et supports de
            formation publiés sous licence libre sur <strong>Wikimedia Commons</strong>. Chaque
            résumé éditorial renvoie directement vers la publication originale.
          </p>

          <div className="mt-8 flex flex-wrap gap-1.5 pt-6 border-t border-[#142D29]/10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#142D29] text-[#FFFFFF]'
                    : 'bg-[#F5F2EA] text-[#262B29]/80 hover:text-[#142D29] border border-[#142D29]/12'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((pub) => (
            <article
              key={pub.id}
              className="bg-[#FFFFFF] border border-[#142D29]/12 flex flex-col justify-between p-5"
            >
              <div>
                <MediaFrame
                  src={pub.image}
                  alt={pub.imageAlt}
                  credit={pub.imageCredit}
                  aspectClass="aspect-[4/3]"
                />
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#262B29]/65">
                  <span className="font-semibold text-[#BB8955]">{pub.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{pub.date}</span>
                </div>
                <h2 className="mt-2 font-display text-lg font-bold text-[#142D29] leading-snug">
                  {pub.title}
                </h2>
                <p className="mt-1 text-xs text-[#262B29]/65">
                  {pub.source} · {pub.project}
                </p>
                <p className="mt-3 text-sm text-[#262B29]/80 leading-relaxed">{pub.summary}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#142D29]/10">
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D29] hover:text-[#BB8955]"
                >
                  <span>Lire la publication originale</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {extraCommonsPdfs.length > 0 &&
          (selectedCategory === 'Toutes' || selectedCategory === 'Supports pédagogiques PDF') && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
              <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#142D29]">
                  Autres présentations PDF indexées sur Wikimedia Commons
                </h2>
                <div className="mt-5 divide-y divide-[#142D29]/10">
                  {extraCommonsPdfs.map((pdf) => (
                    <div
                      key={pdf.name}
                      className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div>
                        <p className="font-display text-sm font-bold text-[#142D29]">
                          {pdf.description || pdf.name.replace(/_/g, ' ')}
                        </p>
                        <p className="mt-0.5 text-xs text-[#262B29]/65 font-mono-tabular">
                          {pdf.name} · {pdf.licenseShortName} · {pdf.timestamp.slice(0, 10)}
                        </p>
                      </div>
                      <a
                        href={pdf.descriptionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142D29] hover:text-[#BB8955] shrink-0"
                      >
                        <span>Ouvrir sur Commons</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
      </section>
    </div>
  );
};
