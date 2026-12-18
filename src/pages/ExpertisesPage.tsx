import React from 'react';
import { ArrowRight } from 'lucide-react';
import { VERIFIED_IDENTITY } from '../data/portfolioData';
import { MediaFrame } from '../components/MediaFrame';

interface ExpertisesPageProps {
  onNavigate: (path: string) => void;
}

const EXPERTISE_DOMAINS = [
  {
    index: '01',
    title: 'Géosciences et biogéographie',
    subtitle: 'Géographie physique · Biogéographie · Environnement · Documentation scientifique',
    description:
      'Ancré dans une identité revendiquée de biogéographe béninois, ce domaine regroupe l’observation et la documentation rigoureuse des milieux naturels, des aires protégées et des dynamiques environnementales.',
    competencies: [
      {
        name: 'Biogéographie & géographie physique',
        detail:
          'Analyse territoriale des écosystèmes, de la flore, du pastoralisme et des interfaces entre sociétés et environnements naturels.',
      },
      {
        name: 'Documentation scientifique & environnementale',
        detail:
          'Rédaction et sourçage d’articles encyclopédiques sur les plantes, les parcs nationaux, les localités géographiques et les parcours de chercheuses et chercheurs (lauréats ACFAS et CNRS).',
      },
      {
        name: 'Photographie documentaire scientifique',
        detail:
          'Couverture visuelle de conférences géographiques (Festival international de Géographie 2026) et organisation de Wiki Loves Earth au Bénin.',
      },
    ],
  },
  {
    index: '02',
    title: 'Connaissance libre & écosystème Wikimedia',
    subtitle: 'Wikipédia · Wikidata · Wikimedia Commons · Contributions collaboratives',
    description:
      'Maîtrise opérationnelle, éditoriale et communautaire des principaux projets Wikimedia, appuyée par des statuts de confiance obtenus par la pratique.',
    competencies: [
      {
        name: 'Wikipédia (français & fongbe)',
        detail:
          'Création, traduction et patrouille d’articles selon les principes fondateurs, critères d’admissibilité et vérification des sources secondaires (statuts rollbacker et autopatrolled).',
      },
      {
        name: 'Wikidata (données structurées)',
        detail:
          'Création, enrichissement et connexion d’éléments sémantiques, ajout de références et formation d’équipes aux data-a-thons (statut rollbacker).',
      },
      {
        name: 'Wikimedia Commons (médiathèque libre)',
        detail:
          'Gestion des licences Creative Commons, catégorisation, métadonnées structurées et renommage de fichiers multimédias (statut filemover).',
      },
    ],
  },
  {
    index: '03',
    title: 'Formation, animation et mentorat',
    subtitle: 'Ateliers présentiels · Webinaires · Supports pédagogiques · Mentorat',
    description:
      'Transmission méthodologique auprès de débutants et de contributeurs intermédiaires à travers l’Afrique francophone, en présentiel comme à distance.',
    competencies: [
      {
        name: 'Ingénierie d’ateliers & webinaires',
        detail:
          'Animation de séances d’orientation, d’ateliers de traduction, d’éditathons à l’Université d’Abomey-Calavi et de sessions Zoom internationales.',
      },
      {
        name: 'Production de supports pédagogiques libres',
        detail:
          'Élaboration de présentations structurées en français sur Wikimedia Commons et Wikidata diffusées sous licence libre.',
      },
      {
        name: 'Mentorat & suivi qualité',
        detail:
          'Accompagnement individuel et patrouille des brouillons et contributions (Africa Wiki Women On-WikiSkills, cohortes AWA 2025 et 2026).',
      },
    ],
  },
  {
    index: '04',
    title: 'Inclusion et justice climatique',
    subtitle: 'Inclusion sociale · Valorisation des femmes · Documentation climatique',
    description:
      'Action ciblée sur la réduction des biais géographiques, linguistiques et de genre dans la production des savoirs en ligne.',
    competencies: [
      {
        name: 'Réduction des biais de genre et représentation',
        detail:
          'Contributions régulières avec Les sans pagEs, Noircir Wikipédia, #SheSaid et accompagnement de mentorées africaines.',
      },
      {
        name: 'Justice climatique & durabilité',
        detail:
          'Documentation des vulnérabilités environnementales et climatiques en Afrique australe et de l’Ouest dans le cadre du programme AWA 2025.',
      },
      {
        name: 'Diversité linguistique africaine',
        detail:
          'Promotion active de la documentation encyclopédique en fongbe (fon.wikipedia.org) et collaboration avec les contributeurs en lingala.',
      },
    ],
  },
  {
    index: '05',
    title: 'Citoyenneté numérique (sensibilisation et documentation)',
    subtitle: 'Participation citoyenne · Droits humains · Vérification face à la désinformation',
    description:
      'Dans le cadre du programme AWA Digitalise Youth 2026, Abdel KARIM coordonne des campagnes de documentation et de sensibilisation encyclopédique. Il ne s’agit pas d’une certification d’ingénierie technique en cybersécurité, mais d’une expertise avérée en structuration et vérification de l’information publique sur ces enjeux.',
    competencies: [
      {
        name: 'Documentation des droits humains & ODD 16',
        detail:
          'Enrichissement d’articles sourcés sur la liberté d’expression, la participation citoyenne et l’e-démocratie au Bénin, au Niger et au Tchad.',
      },
      {
        name: 'Sensibilisation aux cadres de protection des données',
        detail:
          'Animation de campagnes documentaires autour de la Convention de l’Union africaine sur la cybersécurité et la protection des données personnelles.',
      },
      {
        name: 'Éducation aux sources fiables face à l’intox',
        detail:
          'Formation des jeunes contributeurs aux méthodes de vérification documentaire et de sourçage rigoureux sur Wikipédia et Wikidata.',
      },
    ],
  },
];

export const ExpertisesPage: React.FC<ExpertisesPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#F5F2EA]">
      <section className="bg-[#FFFFFF] border-b border-[#142D29]/12 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
              Champs d’action vérifiés
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#142D29] [text-wrap:balance]">
              Expertises &amp; compétences documentées
            </h1>
            <p className="mt-4 text-base text-[#262B29]/80 leading-relaxed max-w-2xl">
              Chaque domaine présenté ici repose exclusivement sur des réalisations publiques, des
              programmes coordonnés et des productions vérifiables sur les plateformes Wikimedia.
            </p>
          </div>
          <div className="lg:col-span-5">
            <MediaFrame
              src={VERIFIED_IDENTITY.archivalImageUrl}
              alt="Atlas géographique d’Afrique de l’Ouest et spécimens botaniques"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {EXPERTISE_DOMAINS.map((domain) => (
            <article
              key={domain.index}
              className="bg-[#FFFFFF] border border-[#142D29]/12 p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5">
                  <span className="font-mono-tabular text-sm font-semibold text-[#BB8955]">
                    {domain.index}.
                  </span>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#142D29]">
                    {domain.title}
                  </h2>
                  <p className="mt-2 text-xs font-medium text-[#262B29]/65">{domain.subtitle}</p>
                  <p className="mt-4 text-sm text-[#262B29]/85 leading-relaxed">
                    {domain.description}
                  </p>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 gap-4">
                  {domain.competencies.map((comp) => (
                    <div
                      key={comp.name}
                      className="bg-[#F5F2EA]/70 border border-[#142D29]/10 p-5"
                    >
                      <h3 className="font-display text-base font-bold text-[#142D29]">
                        {comp.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#262B29]/80 leading-relaxed">
                        {comp.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-wrap items-center justify-between gap-4 bg-[#142D29] text-[#F5F2EA] p-8">
          <div>
            <h2 className="font-display text-xl font-bold text-[#FFFFFF]">
              Besoin d’un formateur, chercheur associé ou coordinateur Wikimedia ?
            </h2>
            <p className="mt-1 text-sm text-[#DCE7DF]/85">
              Échangeons sur vos objectifs d’atelier, de documentation ou de partenariat.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#142D29] bg-[#F5F2EA] hover:bg-[#DCE7DF] transition-colors cursor-pointer"
          >
            <span>Proposer une collaboration</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
