import React, { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import {
  EDITORIAL_SIGNATURE,
  TIMELINE_DATA,
  VERIFIED_IDENTITY,
} from '../data/portfolioData';
import type { WikimediaApiPayload } from '../types/portfolio';
import { MediaFrame } from '../components/MediaFrame';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  wikiData: WikimediaApiPayload | null;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, wikiData }) => {
  const [selectedYear, setSelectedYear] = useState<'Tous' | '2024' | '2025' | '2026'>('Tous');

  const filteredTimeline =
    selectedYear === 'Tous'
      ? TIMELINE_DATA
      : TIMELINE_DATA.filter((item) => item.year === selectedYear);

  const handleDownloadDossier = () => {
    const totalEdits = wikiData?.report?.verifiedStats?.totalGlobalEdits ?? 31452;
    const content = [
      'DOSSIER DE PARCOURS VÉRIFIÉ — ABDEL KARIM (Chado07)',
      '====================================================',
      '',
      `Identité : Abdel KARIM (également mentionné : Rachad Abdel KARIM / Chado07)`,
      `Pays : Bénin`,
      `Positionnement : ${VERIFIED_IDENTITY.roleLine}`,
      `Signature éditoriale : ${EDITORIAL_SIGNATURE}`,
      `Courriel public : ${VERIFIED_IDENTITY.email}`,
      `LinkedIn : ${VERIFIED_IDENTITY.linkedin}`,
      `Meta-Wiki : https://meta.wikimedia.org/wiki/User:Chado07`,
      '',
      '1. ENGAGEMENTS ET RESPONSABILITÉS DOCUMENTÉS',
      '- Wikimédien en résidence & boursier (juin - décembre 2025) : Projet AWA Inclusion et Justice Climatique (African Wikipedian Alliance & Code for Africa).',
      '- Boursier & coordinateur régional Bénin, Niger, Tchad (mars - juillet 2026) : Projet AWA Digitalise Youth 2026.',
      '- Mentor francophone (Wikidata & Wikimedia Commons) : Africa Wiki Women On-WikiSkills Mentorship Program.',
      '- Formateur principal (29 août 2026) : Africa Wiki Women Skill Up Workshop — Initiation à Wikimedia Commons.',
      '- Organisateur local (2025) : Wiki Loves Earth au Bénin.',
      '- Initiateur & participant (30 juillet - 6 novembre 2026) : Challenge 100 WikiDays (100 jours consécutifs, valorisation des scientifiques ACFAS et CNRS).',
      '- Couverture documentaire (octobre 2026) : Festival international de Géographie 2026.',
      '',
      '2. DISTINCTIONS',
      '- Wikiconcours septembre 2024 (Wikipédia en français) : Vainqueur Prix par équipe (Équipe 14) et 2e Prix par article pour « Place des femmes dans la mafia et l’anti mafia ».',
      '',
      '3. STATISTIQUES WIKIMEDIA VÉRIFIÉES',
      `- Total des modifications globales : ${totalEdits.toLocaleString('fr-FR')} sur 22 projets Wikimedia.`,
      '- Statuts techniques : rollbacker (frwiki, wikidata), autopatrolled (frwiki, metawiki), filemover (commonswiki), event-organizer (metawiki).',
      '',
      'Note : Document généré à partir des archives publiques Wikimedia vérifiées. Les diplômes universitaires exacts peuvent être communiqués sur demande via krachadabdel@gmail.com.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Dossier_Parcours_Abdel_KARIM_Chado07.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#F5F2EA]">
      {/* Page Header */}
      <section className="border-b border-[#142D29]/12 bg-[#FFFFFF] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
              Biographie éditoriale
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#142D29] [text-wrap:balance]">
              À propos d’Abdel KARIM
            </h1>
            <p className="mt-4 text-base text-[#262B29]/80 leading-relaxed max-w-2xl">
              {EDITORIAL_SIGNATURE} Portrait d’un biogéographe béninois qui met la méthode
              scientifique et les communs numériques au service d’une documentation équitable de
              l’Afrique et des sciences.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handleDownloadDossier}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#142D29] hover:bg-[#1E403A] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Télécharger le dossier de parcours vérifié</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#142D29] border border-[#142D29]/25 hover:border-[#142D29] transition-colors cursor-pointer"
              >
                <span>Demander le CV complet</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              src={VERIFIED_IDENTITY.portraitUrl}
              alt="Portrait d’Abdel KARIM (Chado07)"
              credit={VERIFIED_IDENTITY.portraitAttribution}
              aspectClass="aspect-[4/5]"
              imgClassName="object-cover object-[52%_18%]"
              className="max-w-sm mx-auto"
            />
          </div>
        </div>
      </section>

      {/* Editorial 8-section structured narrative */}
      <section className="py-14 lg:py-18 border-b border-[#142D29]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            <article id="presentation">
              <h2 className="font-display text-2xl font-bold text-[#142D29]">
                01. Présentation personnelle
              </h2>
              <p className="mt-4 text-base text-[#262B29]/85 leading-[1.75]">
                Originaire du Bénin, <strong className="text-[#142D29]">Abdel KARIM</strong>{' '}
                (également référencé dans les programmes internationaux sous les formes{' '}
                <em>Rachad Abdel KARIM</em> ou <em>KARIM RACHAD ABDEL</em>, et actif sur les
                projets Wikimedia sous l’identifiant{' '}
                <strong className="text-[#142D29]">Chado07</strong>) se définit comme un
                biogéographe et un acteur engagé du savoir libre. Il conçoit son travail éditorial et
                pédagogique de façon transversale, à l’image de la géographie qui relie les milieux
                naturels, les dynamiques humaines et l’accès à l’information.
              </p>
            </article>

            <article id="parcours" className="pt-8 border-t border-[#142D29]/12">
              <h2 className="font-display text-2xl font-bold text-[#142D29]">
                02. Parcours et trajectoire
              </h2>
              <p className="mt-4 text-base text-[#262B29]/85 leading-[1.75]">
                Entré dans le mouvement Wikimedia en janvier 2024, il développe rapidement une
                pratique encyclopédique exigeante sur Wikipédia en français, Wikipédia en fon,
                Wikidata et Wikimedia Commons. Dès septembre 2024, son travail collectif au sein de
                l’Équipe 14 est distingué lors du Wikiconcours francophone. En 2025 et 2026, son
                engagement prend une dimension panafricaine avec l’organisation de{' '}
                <em>Wiki Loves Earth</em> au Bénin, deux bourses successives auprès de l’African
                Wikipedian Alliance et de Code for Africa, ainsi que des missions de mentorat et de
                formation pour Africa Wiki Women.
              </p>
            </article>

            <article id="formation" className="pt-8 border-t border-[#142D29]/12">
              <h2 className="font-display text-2xl font-bold text-[#142D29]">
                03. Formation et ancrage disciplinaire
              </h2>
              <div className="mt-4 bg-[#FFFFFF] border border-[#142D29]/12 p-6">
                <p className="text-base text-[#262B29]/85 leading-[1.75]">
                  Les sources publiques vérifiées (page personnelle Meta-Wiki{' '}
                  <a
                    href="https://meta.wikimedia.org/wiki/User:Chado07"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#142D29] font-medium"
                  >
                    User:Chado07
                  </a>
                  ) attestent son positionnement de <strong>biogéographe béninois</strong> et son
                  intérêt marqué pour la géographie physique, la botanique, les aires protégées et
                  la géographie environnementale, illustré notamment par sa participation active au{' '}
                  <strong>Festival international de Géographie 2026</strong>.
                </p>
                <p className="mt-3 text-xs text-[#262B29]/70 leading-relaxed">
                  Par rigueur documentaire, aucun intitulé de diplôme universitaire ou nom
                  d’établissement non confirmé publiquement n’est affiché ici ; les attestations
                  académiques détaillées peuvent être transmises directement sur demande.
                </p>
              </div>
            </article>

            <article id="experiences" className="pt-8 border-t border-[#142D29]/12">
              <h2 className="font-display text-2xl font-bold text-[#142D29]">
                04. Expériences clés
              </h2>
              <ul className="mt-4 space-y-4 text-sm text-[#262B29]/85 leading-relaxed">
                <li className="bg-[#FFFFFF] border border-[#142D29]/12 p-5">
                  <p className="font-bold text-[#142D29]">
                    Wikimédien en résidence &amp; Boursier — Code for Africa / AWA (juin – décembre
                    2025)
                  </p>
                  <p className="mt-1.5">
                    Pilotage d’ateliers présentiels au Bénin et de webinaires pour des participants
                    du Bénin, de RDC, de Côte d’Ivoire et de Guinée dans le cadre du projet AWA
                    Inclusion et Justice Climatique 2025.
                  </p>
                </li>
                <li className="bg-[#FFFFFF] border border-[#142D29]/12 p-5">
                  <p className="font-bold text-[#142D29]">
                    Boursier &amp; Coordinateur régional — AWA Digitalise Youth 2026 (mars –
                    juillet 2026)
                  </p>
                  <p className="mt-1.5">
                    Constitution et encadrement d’une équipe d’environ 20 contributeurs novices sur
                    le Bénin, le Niger et le Tchad autour des droits humains, de la citoyenneté
                    numérique et de la lutte contre la désinformation.
                  </p>
                </li>
                <li className="bg-[#FFFFFF] border border-[#142D29]/12 p-5">
                  <p className="font-bold text-[#142D29]">
                    Mentor francophone &amp; Formateur — Africa Wiki Women (2025 – 2026)
                  </p>
                  <p className="mt-1.5">
                    Accompagnement sur Wikidata et Wikimedia Commons (programme On-WikiSkills) et
                    animation du Skill Up Workshop d’août 2026 sur le téléversement multimédia.
                  </p>
                </li>
              </ul>
            </article>

            <article id="engagement-wikimedia" className="pt-8 border-t border-[#142D29]/12">
              <h2 className="font-display text-2xl font-bold text-[#142D29]">
                05. Engagement Wikimedia et diversité linguistique
              </h2>
              <p className="mt-4 text-base text-[#262B29]/85 leading-[1.75]">
                Avec plus de 31 450 contributions réparties sur 22 projets Wikimedia, Abdel KARIM
                agit à la fois sur l’encyclopédie en français, sur la version en{' '}
                <strong>fongbe (fon.wikipedia.org)</strong> avec plus de 700 créations d’articles,
                ainsi que sur Wikidata, Wikiquote (#SheSaid) et Wikimedia Commons. Les statuts
                communautaires qui lui ont été confiés (<em>rollbacker</em>,{' '}
                <em>autopatrolled</em>, <em>filemover</em>, <em>event-organizer</em>) témoignent de
                sa maîtrise des normes éditoriales et techniques.
              </p>
            </article>

            <article id="inclusion-environnement" className="pt-8 border-t border-[#142D29]/12">
              <h2 className="font-display text-2xl font-bold text-[#142D29]">
                06. Inclusion, climat et valorisation des sciences
              </h2>
              <p className="mt-4 text-base text-[#262B29]/85 leading-[1.75]">
                Son engagement relie étroitement justice climatique, équité de genre et visibilité
                des scientifiques : organisation de <em>Wiki Loves Earth</em> au Bénin en 2025,
                participation aux projets <em>Les sans pagEs</em> et <em>Noircir Wikipédia</em>, et
                réalisation du challenge <em>100 WikiDays</em> (30 juillet – 6 novembre 2026) dédié
                à la biographie de chercheuses et chercheurs lauréats de l’ACFAS et du CNRS.
              </p>
            </article>

            <article id="vision" className="pt-8 border-t border-[#142D29]/12">
              <h2 className="font-display text-2xl font-bold text-[#142D29]">
                07. Vision professionnelle
              </h2>
              <blockquote className="mt-4 bg-[#142D29] text-[#F5F2EA] p-7">
                <p className="font-display text-xl sm:text-2xl font-medium leading-snug">
                  {EDITORIAL_SIGNATURE}
                </p>
                <p className="mt-3 text-sm text-[#DCE7DF]/85 leading-relaxed">
                  Documenter avec rigueur les réalités africaines, former des communautés
                  autonomes et bâtir des ponts durables entre recherche scientifique, institutions
                  et savoir libre.
                </p>
              </blockquote>
            </article>
          </div>

          {/* Sidebar: Archival & field photography */}
          <aside className="lg:col-span-4 space-y-8">
            <MediaFrame
              src="/media/commons/Chado07_AWA_Fellow_2026.jpg"
              alt="Abdel KARIM, boursier AWA Digitalise Youth 2026"
              credit="Chado07 · Wikimedia Commons · CC BY 3.0"
              aspectClass="aspect-[16/9]"
            />
            <MediaFrame
              src={VERIFIED_IDENTITY.biogeographyImageUrl}
              alt="Milieu humide côtier et mangrove illustrant la biogéographie ouest-africaine"
              credit="Étude visuelle de terrain — milieux côtiers du Bénin"
              aspectClass="aspect-[4/3]"
            />
            <div className="bg-[#FFFFFF] border border-[#142D29]/12 p-6">
              <h3 className="font-display text-base font-bold text-[#142D29]">
                Repères d’identité publique
              </h3>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between gap-4 py-2 border-b border-[#142D29]/8">
                  <dt className="text-[#262B29]/65">Nom professionnel</dt>
                  <dd className="font-semibold text-[#142D29]">Abdel KARIM</dd>
                </div>
                <div className="flex justify-between gap-4 py-2 border-b border-[#142D29]/8">
                  <dt className="text-[#262B29]/65">Identifiant Wikimedia</dt>
                  <dd className="font-mono-tabular font-semibold text-[#142D29]">Chado07</dd>
                </div>
                <div className="flex justify-between gap-4 py-2 border-b border-[#142D29]/8">
                  <dt className="text-[#262B29]/65">Pays</dt>
                  <dd className="font-semibold text-[#142D29]">Bénin</dd>
                </div>
                <div className="flex justify-between gap-4 py-2">
                  <dt className="text-[#262B29]/65">Courriel public</dt>
                  <dd className="font-mono-tabular text-[#142D29]">{VERIFIED_IDENTITY.email}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-8 border-b border-[#142D29]/12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#BB8955]">
                Repères chronologiques vérifiés
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#142D29]">
                Chronologie interactive (2024 – 2026)
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#F5F2EA] border border-[#142D29]/12">
              {(['Tous', '2024', '2025', '2026'] as const).map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedYear === yr
                      ? 'bg-[#142D29] text-[#FFFFFF]'
                      : 'text-[#262B29]/75 hover:text-[#142D29]'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-6">
            {filteredTimeline.map((entry) => (
              <div
                key={entry.title}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-[#F5F2EA]/55 border border-[#142D29]/12 p-6"
              >
                <div className="md:col-span-3">
                  <span className="font-mono-tabular text-xs font-semibold text-[#BB8955]">
                    {entry.period}
                  </span>
                  <p className="mt-1 text-xs font-medium text-[#262B29]/70">
                    {entry.organization}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-lg font-bold text-[#142D29]">{entry.title}</h3>
                  <p className="mt-2 text-sm text-[#262B29]/80 leading-relaxed">
                    {entry.description}
                  </p>
                  <a
                    href={entry.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#142D29] hover:text-[#BB8955]"
                  >
                    <span>Source : {entry.sourceLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
