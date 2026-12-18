import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_SIGNATURE, VERIFIED_IDENTITY } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (path: string) => void;
  syncedAt?: string;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, syncedAt }) => {
  const formattedSync = syncedAt
    ? new Date(syncedAt).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <footer className="bg-[#142D29] text-[#F5F2EA] border-t border-[#142D29]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F5F2EA]/15">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold tracking-tight text-[#FFFFFF]">
              ABDEL KARIM
            </p>
            <p className="mt-2 text-sm text-[#DCE7DF]">
              {VERIFIED_IDENTITY.roleLine} · {VERIFIED_IDENTITY.country}
            </p>
            <p className="mt-4 text-sm text-[#F5F2EA]/80 max-w-md leading-relaxed">
              {EDITORIAL_SIGNATURE}
            </p>
            <a
              href={`mailto:${VERIFIED_IDENTITY.email}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#BB8955] hover:text-[#DCE7DF] transition-colors"
            >
              {VERIFIED_IDENTITY.email}
            </a>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#DCE7DF]/70 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5F2EA]/85">
              {[
                { label: 'Accueil', path: '/' },
                { label: 'À propos', path: '/a-propos' },
                { label: 'Expertises', path: '/expertises' },
                { label: 'Projets', path: '/projets' },
                { label: 'Contributions', path: '/contributions' },
                { label: 'Publications', path: '/publications' },
                { label: 'Formations & Interventions', path: '/formations' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#DCE7DF]/70 mb-4">
              Présence publique vérifiée
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5F2EA]/85">
              {[
                {
                  label: 'Meta-Wiki — User:Chado07',
                  url: 'https://meta.wikimedia.org/wiki/User:Chado07',
                },
                {
                  label: 'Wikipédia en français — Utilisateur:Chado07',
                  url: 'https://fr.wikipedia.org/wiki/Utilisateur:Chado07',
                },
                {
                  label: 'Wikimedia Commons — Fichiers Chado07',
                  url: 'https://commons.wikimedia.org/wiki/Special:ListFiles/Chado07',
                },
                {
                  label: 'Wikidata — Contributions Chado07',
                  url: 'https://www.wikidata.org/wiki/Special:Contributions/Chado07',
                },
                {
                  label: 'Wikimedia Diff — Publications',
                  url: 'https://diff.wikimedia.org/fr/author/chado07/',
                },
                {
                  label: 'LinkedIn — Abdel KARIM',
                  url: VERIFIED_IDENTITY.linkedin,
                },
              ].map((ext) => (
                <li key={ext.url}>
                  <a
                    href={ext.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors"
                  >
                    <span>{ext.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-65" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#DCE7DF]/70">
          <p>
            © {new Date().getFullYear()} Abdel KARIM (Chado07). Contenus factuels sourcés sur les
            archives publiques Wikimedia.
          </p>
          {formattedSync && (
            <p className="font-mono-tabular">
              Données Wikimedia synchronisées le {formattedSync}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
};
