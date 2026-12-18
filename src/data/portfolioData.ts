import type {
  ProjectItem,
  PublicationItem,
  TimelineEntry,
  TrainingItem,
} from '../types/portfolio';

export const EDITORIAL_SIGNATURE =
  '« Faire du savoir libre un levier d’inclusion et d’impact. »';

export const VERIFIED_IDENTITY = {
  name: 'ABDEL KARIM',
  displayName: 'Abdel KARIM',
  variants: ['Rachad Abdel KARIM', 'KARIM RACHAD ABDEL', 'Chado07'],
  roleLine: 'Biogéographe · Wikimédien · Formateur',
  country: 'Bénin',
  email: 'krachadabdel@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abdel-karim-94807219b/',
  portraitUrl: '/assets/aistudio/542e7915-8f72-4839-aa24-fd870271dfc8_8245c524.jfif',
  portraitSource: 'https://commons.wikimedia.org/wiki/User:Chado07',
  portraitAttribution: 'Rachad Abdel KARIM — Chado07',
  heroAtlasUrl: '/src/assets/images/hero_topographic_atlas_1797575717465.jpg',
  biogeographyImageUrl: '/src/assets/images/biogeography_field_study_1797575716783.jpg',
  archivalImageUrl: '/src/assets/images/open_knowledge_archival_1797575718738.jpg',
  climateLandscapeUrl: '/src/assets/images/climate_justice_landscape_1797575718779.jpg',
};

export const FOUR_AXES = [
  {
    index: '01',
    title: 'Géosciences et biogéographie',
    summary:
      'Approche scientifique ancrée en biogéographie et géographie physique : étude des milieux naturels, documentation botanique, pastoralisme, parcs nationaux et vulnérabilités territoriales.',
    points: [
      'Biogéographie et dynamique des milieux tropicaux',
      'Documentation des parcs nationaux, plantes et localités',
      'Couverture photographique du Festival international de Géographie 2026',
    ],
  },
  {
    index: '02',
    title: 'Connaissance libre et mouvement Wikimedia',
    summary:
      'Contribution éditoriale et structuration sémantique sur l’ensemble de l’écosystème Wikimedia, avec un engagement rigoureux sur la fiabilité des sources et l’admissibilité encyclopédique.',
    points: [
      '31 452 modifications globales vérifiées sur 22 projets Wikimedia',
      'Statuts techniques rollbacker, autopatrolled, filemover et event-organizer',
      'Valorisation linguistique multilingue : français, fongbe et lingala',
    ],
  },
  {
    index: '03',
    title: 'Formation, mentorat et transmission',
    summary:
      'Conception de parcours pédagogiques et accompagnement de cohortes de contributeurs en présentiel au Bénin et à distance dans plusieurs pays d’Afrique francophone.',
    points: [
      'Ateliers pratiques à l’Université d’Abomey-Calavi et à Tanguiéta',
      'Mentor francophone dans le programme Africa Wiki Women On-WikiSkills',
      'Supports pédagogiques publiés sous licence libre sur Wikimedia Commons',
    ],
  },
  {
    index: '04',
    title: 'Inclusion numérique et justice climatique',
    summary:
      'Réduction des biais géographiques et de genre dans les savoirs numériques, sensibilisation aux droits humains et amplification des voix africaines face aux enjeux climatiques.',
    points: [
      'Wikimédien en résidence pour Code for Africa et AWA (juin–décembre 2025)',
      'Coordinateur Bénin–Niger–Tchad pour AWA Digitalise Youth 2026',
      'Engagement actif avec Les sans pagEs, Noircir Wikipédia et #SheSaid',
    ],
  },
];

export const VERIFIED_ORGANIZATIONS = [
  {
    name: 'African Wikipedian Alliance (AWA)',
    relation: 'Boursier & Coordinateur de campagnes (2025 & 2026)',
    url: 'https://meta.wikimedia.org/wiki/AWA_Inclusion_and_Climate_Justice_Project/Abdel_Karim',
  },
  {
    name: 'Code for Africa (CfA)',
    relation: 'Wikimédien en résidence — Programme AWA',
    url: 'https://diff.wikimedia.org/fr/2025/08/28/de-cotonou-a-nairobi-ce-que-ma-apporte-wikimania-2025/',
  },
  {
    name: 'Africa Wiki Women (AWW)',
    relation: 'Mentor francophone (Wikidata & Commons) et formateur Skill Up',
    url: 'https://meta.wikimedia.org/wiki/AWW_On_WikiSkills_Mentorship_Program/Mentors',
  },
  {
    name: 'Wikimédiens du Bénin',
    relation: 'Membre actif, organisateur Wiki Loves Earth 2025 & 100 WikiDays',
    url: 'https://meta.wikimedia.org/wiki/User:Chado07',
  },
  {
    name: 'Communauté WikiFon du Bénin',
    relation: 'Partenaire d’ateliers d’édition en langue fongbe',
    url: 'https://fon.wikipedia.org/wiki/Special:Contributions/Chado07',
  },
  {
    name: 'Les sans pagEs & Noircir Wikipédia',
    relation: 'Contributeur engagé contre les biais de genre et raciaux',
    url: 'https://fr.wikipedia.org/wiki/Utilisateur:Chado07',
  },
  {
    name: 'Festival international de Géographie (FIG)',
    relation: 'Couverture documentaire sur Wikimedia Commons (octobre 2026)',
    url: 'https://commons.wikimedia.org/wiki/Special:ListFiles/Chado07',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: 'awa-inclusion-climate-justice-2025',
    title: 'AWA Inclusion et Justice Climatique 2025',
    shortTitle: 'AWA Inclusion & Climat 2025',
    category: 'Inclusion & Climat',
    period: 'Juin — Décembre 2025',
    year: '2025',
    organization: 'African Wikipedian Alliance (AWA) & Code for Africa',
    role: 'Wikimédien en résidence, boursier formateur et patrouilleur qualité',
    summary:
      'Programme panafricain visant à combler les lacunes encyclopédiques sur l’équité de genre, les droits humains et la justice climatique en Afrique australe, avec mobilisation de contributeurs francophones.',
    presentation:
      'Mené entre juin et décembre 2025 sous l’égide de l’African Wikipedian Alliance et de Code for Africa, ce programme a mobilisé des contributeurs du Bénin, de République démocratique du Congo, de Côte d’Ivoire et de Guinée Conakry pour documenter les réalités de l’Afrique du Sud, de l’Angola et du Lesotho sur Wikipédia, Wikidata et Wikimedia Commons.',
    context:
      'Les thématiques liées aux femmes notables, aux communautés marginalisées et aux initiatives climatiques en Afrique australe souffraient d’une sous-représentation marquée sur Wikipédia en français et dans les langues africaines.',
    objectives: [
      'Former de nouveaux et jeunes contributeurs aux techniques de traduction, d’admissibilité et de wikification.',
      'Documenter de manière sourcée la justice climatique, l’équité de genre et les droits des minorités en Afrique australe.',
      'Assurer la qualité encyclopédique par des séances régulières de patrouille et de relecture en direct.',
    ],
    actions: [
      'Animation de séances d’orientation, webinaires sur la traduction (avec Nanoyo88) et critères d’admissibilité.',
      'Ateliers présentiels à Abomey-Calavi et à l’Université d’Abomey-Calavi avec WikiFon du Bénin.',
      'Webinaires de suivi pour les participants en RDC et à Tanguiéta, et patrouilles continues sur frwiki, fonwiki et Wikidata.',
    ],
    methodology:
      'Approche hybride combinant évaluation initiale des besoins, ateliers pratiques en présentiel, heures de bureau virtuelles hebdomadaires, et suivi par hashtag (#AWA-ICJ) sur Outreach Dashboard.',
    individualResults: [
      'Plus de 20 sessions d’accompagnement, webinaires et patrouilles documentées sur Meta-Wiki.',
      '263+ modifications individuelles identifiées sous le hashtag #AWA-ICJ (plus 55 variantes #AWA-IJC).',
      'Publication de 4 articles d’analyse et de bilan sur Wikimedia Diff entre juillet et novembre 2025.',
    ],
    collectiveResults: [
      'Plus d’une centaine de contenus créés ou enrichis collectivement sur Wikipédia (français, fongbe, lingala) et Wikidata.',
      '56 contributions enregistrées sur le seul mois de septembre 2025 (dont 32 traductions et 16 nouveaux articles).',
    ],
    image: '/media/commons/_ditathon_de_Wiki_de_Wiki_Fon_du_5_septembre_2025.jpg',
    imageAlt: 'Atelier d’édition WikiFon du 5 septembre 2025 au Bénin dans le cadre du projet AWA',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY-SA 4.0',
    documents: [
      {
        label: 'Page de suivi officiel du projet sur Meta-Wiki',
        url: 'https://meta.wikimedia.org/wiki/AWA_Inclusion_and_Climate_Justice_Project/Abdel_Karim',
      },
      {
        label: 'Article Diff — Combler les biais par le Projet AWA (juillet 2025)',
        url: 'https://diff.wikimedia.org/fr/2025/07/27/combler-les-biais-enrichir-le-savoir-par-le-projet-awa/',
      },
    ],
    externalLinks: [
      {
        label: 'Outreach Dashboard AWA-ICJ',
        url: 'https://outreachdashboard.wmflabs.org/courses/Code_For_Africa_and_African_Wikipedian_Alliance/AWA_Inclusion_and_Climate_Justice_Project-Abdel_Karim',
      },
      {
        label: 'Catégorie Commons du projet',
        url: 'https://commons.wikimedia.org/wiki/Category:AWA_Inclusion_and_Climate_Justice_Project/Abdel_Karim',
      },
    ],
    featured: true,
  },
  {
    slug: 'awa-digitalise-youth-2026',
    title: 'AWA Digitalise Youth 2026',
    shortTitle: 'AWA Digitalise Youth 2026',
    category: 'Citoyenneté numérique',
    period: 'Mars — Juillet 2026',
    year: '2026',
    organization: 'African Wikipedian Alliance (AWA) & Code for Africa',
    role: 'Boursier (Fellow) et coordinateur pour le Bénin, le Niger et le Tchad',
    summary:
      'Campagne régionale de documentation sourcée dédiée à l’engagement civique des jeunes, aux droits humains, à la gouvernance numérique et à la résilience face à la désinformation.',
    presentation:
      'Sélectionné comme AWA Digitalise Youth Fellow 2026, Abdel KARIM a coordonné de mars à juillet 2026 les contributions encyclopédiques et Wikidata portant sur trois pays : le Bénin, le Niger et le Tchad.',
    context:
      'Face à la désinformation et au déficit de notoriété numérique des acteurs civiques et technologiques au Sahel et en Afrique de l’Ouest, la campagne visait à consolider des références vérifiables sur Wikipédia et Wikidata.',
    objectives: [
      'Documenter la Convention de l’Union africaine sur la cybersécurité et la protection des données personnelles, l’e-démocratie, l’ODD 16, la liberté d’expression et les droits humains.',
      'Former une nouvelle génération de contributeurs à la vérification rigoureuse des sources secondaires.',
      'Mettre en lumière des innovateurs et acteurs numériques du Bénin, du Niger et du Tchad.',
    ],
    actions: [
      'Constitution et encadrement d’une équipe d’environ 20 contributeurs novices en lien avec WikiFon du Bénin et les Wikimédiens du Niger.',
      'Séances de formation en ligne et en présentiel sur la vérification des faits, l’édition Wikipédia et la structuration Wikidata.',
      'Organisation d’edit-a-thons, de data-a-thons (#AWA-DY) et de patrouilles éditoriales.',
    ],
    methodology:
      'Planification mensuelle par pays (démarrage ciblé sur le Niger en mars, suivi du Bénin et du Tchad), accompagnée d’un appui méthodologique sur les critères d’admissibilité et la traçabilité via #AWA-DY.',
    individualResults: [
      'Coordination régionale réussie sur 3 pays et encadrement continu d’une cohorte d’environ 20 novices.',
      'Publication de deux retours d’expérience majeurs sur Wikimedia Diff (avril et juillet 2026).',
      'Contributions et relectures documentées sous #AWA-DY sur Wikipédia en français et Wikidata.',
    ],
    collectiveResults: [
      'Enrichissement de biographies et d’institutions liées au numérique et aux droits humains au Bénin, au Niger et au Tchad.',
    ],
    image: '/media/commons/Chado07_AWA_Fellow_2026.jpg',
    imageAlt: 'Abdel KARIM, boursier AWA Digitalise Youth Fellow 2026',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY 3.0',
    documents: [
      {
        label: 'Page officielle du projet sur Meta-Wiki',
        url: 'https://meta.wikimedia.org/wiki/Event:AWA_Digitalise_Youth_Fellow-KARIM_RACHAD_ABDEL',
      },
      {
        label: 'Article Diff — Déconstruire les biais sur le Sahel (juillet 2026)',
        url: 'https://diff.wikimedia.org/fr/2026/07/22/comment-la-bourse-awa-a-deconstruit-mes-biais-sur-le-sahel/',
      },
    ],
    externalLinks: [
      {
        label: 'Article Diff — Jeunesse et droits humains face à l’intox (avril 2026)',
        url: 'https://diff.wikimedia.org/fr/2026/04/05/projet-awa-digitalise-youth-2026-la-jeunesse-et-les-droits-humains-mieux-sources-face-a-lintox/',
      },
    ],
    featured: true,
  },
  {
    slug: 'challenge-100-wikidays-2026',
    title: 'Challenge 100 WikiDays — Valoriser les scientifiques',
    shortTitle: 'Challenge 100 WikiDays',
    category: 'Savoir libre & Sciences',
    period: '30 juillet — 6 novembre 2026',
    year: '2026',
    organization: 'Wikimédiens du Bénin & Les sans pagEs',
    role: 'Initiateur communautaire et contributeur quotidien sur 100 jours consécutifs',
    summary:
      'Défi de création d’au moins un article encyclopédique par jour pendant 100 jours consécutifs sur Wikipédia en français, orienté vers la reconnaissance de chercheuses et chercheurs internationaux.',
    presentation:
      'Lancé initialement pour maintenir la dynamique des contributeurs béninois avec l’appui d’Adoscam et de la communauté Les sans pagEs, le défi s’est transformé en un travail documentaire ciblé sur les scientifiques lauréats de l’ACFAS et médaillés du CNRS encore absents de Wikipédia.',
    context:
      'De nombreux scientifiques de renommée internationale disposant de sources académiques et institutionnelles solides demeuraient absents des versions francophone et anglophone de Wikipédia.',
    objectives: [
      'Maintenir une régularité quotidienne d’édition sur 100 jours consécutifs.',
      'Rechercher et synthétiser la littérature scientifique et les distinctions institutionnelles (ACFAS, CNRS).',
      'Accompagner en parallèle d’autres membres des Wikimédiens du Bénin via un suivi collaboratif.',
    ],
    actions: [
      'Création d’au moins un nouvel article chaque jour du 30 juillet au 6 novembre 2026 sur Wikipédia en français.',
      'Constitution de bibliographies fiables et rédaction de biographies de scientifiques (ex. Roxane Maranger, Michelle Garneau, Beatrix Beisner, Emmanuel Dupoux, Brice Bathellier, Philippe Archambault).',
      'Partage méthodologique avec les membres engagés sur la page événementielle Meta.',
    ],
    methodology:
      'Veille sur les récipiendaires de distinctions scientifiques, vérification stricte des critères de notoriété académique, rédaction neutre et indexation par le hashtag #100Wikidays.',
    individualResults: [
      '100 jours consécutifs complétés sans interruption (30 juillet – 6 novembre 2026).',
      '117+ contributions vérifiées portant le hashtag #100Wikidays dans l’API Wikipédia en français.',
      'Publication de l’analyse « 100 Wikidays sur Wikipédia : pourquoi j’ai décidé de valoriser des scientifiques » sur Diff (20 novembre 2026).',
    ],
    collectiveResults: [
      'Dynamisation de la communauté des Wikimédiens du Bénin autour de la création régulière d’articles sourcés.',
    ],
    image: '/src/assets/images/open_knowledge_archival_1797575718738.jpg',
    imageAlt: 'Archives documentaires, atlas géographique et spécimens botaniques illustrant le travail scientifique',
    imageCredit: 'Composition éditoriale · Archives scientifiques et savoir libre',
    documents: [
      {
        label: 'Article Diff — 100 Wikidays : valoriser des scientifiques',
        url: 'https://diff.wikimedia.org/fr/2026/11/20/100-wikidays-sur-wikipedia-pourquoi-jai-decide-de-valoriser-des-scientifiques/',
      },
    ],
    externalLinks: [
      {
        label: 'Contributions Chado07 sur Wikipédia en français',
        url: 'https://fr.wikipedia.org/wiki/Sp%C3%A9cial:Contributions/Chado07',
      },
    ],
    featured: true,
  },
  {
    slug: 'mentorat-africa-wiki-women',
    title: 'Mentorat Africa Wiki Women On-WikiSkills',
    shortTitle: 'Mentorat Africa Wiki Women',
    category: 'Formation & Mentorat',
    period: '2025 — 2026',
    year: '2026',
    organization: 'Africa Wiki Women (AWW)',
    role: 'Mentor francophone (Wikidata & Wikimedia Commons)',
    summary:
      'Accompagnement personnalisé de contributrices africaines francophones à la structuration de données sur Wikidata et à la documentation multimédia sur Wikimedia Commons.',
    presentation:
      'Dans le cadre du programme On-WikiSkills Mentorship Program d’Africa Wiki Women, Abdel KARIM intervient comme mentor francophone pour renforcer les compétences techniques des participantes et réduire le fossé de genre sur les projets Wikimedia.',
    context:
      'Les contributrices francophones disposent souvent de moins de ressources pédagogiques structurées en français sur les aspects techniques de Wikidata et de Wikimedia Commons.',
    objectives: [
      'Transmettre les bases pratiques de modélisation d’éléments et de requêtes sur Wikidata.',
      'Former aux règles de licences libres, de description et de catégorisation sur Wikimedia Commons.',
      'Accompagner les mentorées vers une autonomie durable au sein de leurs communautés locales.',
    ],
    actions: [
      'Rédaction et publication de supports de formation complets en PDF sur Wikimedia Commons.',
      'Sessions d’accompagnement francophones répertoriées sur Meta-Wiki et dans le rapport Diff du programme (2 juin 2026).',
    ],
    methodology:
      'Mentorat pratique orienté projet, combinant présentations visuelles structurées, exercices guidés et révision des contributions.',
    individualResults: [
      'Référencé officiellement comme mentor francophone sur la page des mentors AWW (Wikidata) et dans le bilan Diff du 2 juin 2026 (Commons).',
      'Publication de 3 supports pédagogiques PDF dédiés à AWW sur Wikimedia Commons.',
    ],
    collectiveResults: [
      'Montée en compétence des cohortes francophones d’Africa Wiki Women sur Wikidata et Commons.',
    ],
    image: '/media/commons/Beatrix_Beisner.jpg',
    imageAlt: 'Portrait scientifique documenté et réutilisé sur Wikimedia Commons',
    imageCredit: 'Chado07 · Wikimedia Commons · Documentation scientifique libre',
    documents: [
      {
        label: 'Support PDF — Initiation à Wikidata (2 heures)',
        url: 'https://commons.wikimedia.org/wiki/File:Initiation_%C3%A0_Wikidata_2_heures.pptx.pdf',
      },
      {
        label: 'Support PDF — Introduction à Commons (AWW WikiSkills)',
        url: 'https://commons.wikimedia.org/wiki/File:Introduction_%C3%A0_Commons.pptm.pdf',
      },
    ],
    externalLinks: [
      {
        label: 'Liste des mentors AWW sur Meta-Wiki',
        url: 'https://meta.wikimedia.org/wiki/AWW_On_WikiSkills_Mentorship_Program/Mentors',
      },
      {
        label: 'Bilan du programme sur Wikimedia Diff (juin 2026)',
        url: 'https://diff.wikimedia.org/2026/06/02/celebrating-growth-impact-and-digital-inclusion-africa-wiki-women-on-wiki-skills-mentorship-program/',
      },
    ],
    featured: true,
  },
  {
    slug: 'formation-wikimedia-commons-aww-2026',
    title: 'Atelier Skill Up — Initiation à Wikimedia Commons',
    shortTitle: 'Atelier Commons AWW 2026',
    category: 'Formation & Mentorat',
    period: 'Août — Septembre 2026',
    year: '2026',
    organization: 'Africa Wiki Women (AWW)',
    role: 'Formateur principal (en collaboration avec Mammysou17, modératrice)',
    summary:
      'Atelier pratique de deux heures et campagne d’accompagnement sur le téléversement conforme de photographies, vidéos et documents PDF sur Wikimedia Commons.',
    presentation:
      'Animé le 29 août 2026 en ligne (Zoom), cet atelier du programme Africa Wiki Women Skill Up Workshop a initié les participantes à la médiathèque libre Wikimedia Commons, en prélude à une campagne de téléversement d’un mois.',
    context:
      'De nombreux fichiers téléversés par des débutants risquent la suppression faute de maîtrise des licences libres, de l’attribution ou de la catégorisation.',
    objectives: [
      'Comprendre le rôle de Wikimedia Commons dans l’écosystème Wikimedia.',
      'Maîtriser les licences libres, la description structurée, les catégories et les métadonnées.',
      'Réaliser des exercices pratiques de téléversement (photos, vidéos, PDF).',
    ],
    actions: [
      'Animation d’un atelier pratique de 2 heures le 29 août 2026 (17h00 UTC).',
      'Publication du support « Introduction_à_Commons.pptm_AWW_2026.pdf ».',
      'Structuration d’une grille d’évaluation qualitative (qualité visuelle, métadonnées, catégorisation, originalité, respect des licences).',
    ],
    methodology:
      'Démonstration en direct, exercices guidés de téléversement et évaluation selon une grille à 6 critères publiée sur Meta-Wiki.',
    individualResults: [
      'Conception de la grille d’évaluation et du support de cours dédié.',
      'Encadrement de la session francophone d’août 2026.',
    ],
    collectiveResults: [
      'Campagne associée du 29 août au 29 septembre 2026 combinant rédaction sur les femmes africaines et téléversements Commons.',
    ],
    image: '/media/commons/Seine___Vitry.jpg',
    imageAlt: 'Photographie documentaire de la Seine à Vitry téléversée sur Wikimedia Commons sous licence CC BY 4.0',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY 4.0',
    documents: [
      {
        label: 'Support PDF — Programme de Mentorat AWW 2026',
        url: 'https://commons.wikimedia.org/wiki/File:Introduction_%C3%A0_Commons.pptm_AWW_2026.pdf',
      },
    ],
    externalLinks: [
      {
        label: 'Page de l’événement sur Meta-Wiki',
        url: 'https://meta.wikimedia.org/wiki/Event:Africa_Wiki_Women_Skill_Up_Workshop_2026/Ao%C3%BBt',
      },
    ],
  },
  {
    slug: 'wiki-loves-earth-fig-2026',
    title: 'Wiki Loves Earth Bénin 2025 & Couverture du FIG 2026',
    shortTitle: 'Patrimoine naturel & FIG 2026',
    category: 'Inclusion & Climat',
    period: '2025 — Octobre 2026',
    year: '2025',
    organization: 'Wikimédiens du Bénin & Festival international de Géographie',
    role: 'Organisateur local (WLE 2025) & Photographe documentaire scientifique (FIG 2026)',
    summary:
      'Mobilisation pour la documentation photographique du patrimoine naturel béninois (Wiki Loves Earth 2025) et couverture scientifique des tables rondes géographiques au FIG 2026.',
    presentation:
      'Alliant son expertise de biogéographe à sa maîtrise de Wikimedia Commons (statut filemover), Abdel KARIM a organisé Wiki Loves Earth au Bénin en 2025 et documenté en octobre 2026 des conférences clés du Festival international de Géographie sur la justice climatique, le pastoralisme et les paysages nocturnes.',
    context:
      'Les aires naturelles protégées béninoises ainsi que les chercheurs et conférenciers francophones en géographie nécessitent une iconographie libre et correctement indexée.',
    objectives: [
      'Valoriser les écosystèmes et parcs nationaux du Bénin dans la médiathèque libre mondiale.',
      'Documenter visuellement les débats contemporains de géographie physique, environnementale et climatique.',
    ],
    actions: [
      'Organisation de l’édition 2025 de Wiki Loves Earth au Bénin.',
      'Prise de vue et téléversement sur Commons de portraits et conférences au FIG 2026 (Anne Savinel-Barras, Samuel Challéat, Johan Milian, Laurent Lelli, Jean Bernard Pannekoecke, Noémie Suissa, Sonia Déchamps).',
    ],
    methodology:
      'Photographie documentaire de terrain, renseignement rigoureux des métadonnées scientifiques, géolocalisation et catégorisation thématique sous licence CC BY-SA 4.0.',
    individualResults: [
      'Organisation confirmée de Wiki Loves Earth 2025 au Bénin (source Diff, 28 août 2025).',
      'Plus de 20 photographies documentaires haute résolution publiées au FIG 2026 sous licence CC BY-SA 4.0.',
    ],
    collectiveResults: [
      'Enrichissement durable de l’iconographie libre en géographie et environnement sur Wikimedia Commons.',
    ],
    image: '/media/commons/Anne_Savinel-Barras_au_Festival_international_de_G_ographie_2026.jpg',
    imageAlt: 'Anne Savinel-Barras lors d’une conférence sur la justice climatique au Festival international de Géographie 2026',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY-SA 4.0',
    documents: [
      {
        label: 'Liste complète des fichiers Commons de Chado07',
        url: 'https://commons.wikimedia.org/wiki/Special:ListFiles/Chado07',
      },
    ],
    externalLinks: [
      {
        label: 'Récit Wikimania 2025 mentionnant WLE Bénin',
        url: 'https://diff.wikimedia.org/fr/2025/08/28/de-cotonou-a-nairobi-ce-que-ma-apporte-wikimania-2025/',
      },
    ],
  },
];

export const PUBLICATIONS_CATALOG: PublicationItem[] = [
  {
    id: 'diff-100-wikidays-2026',
    title: '100 Wikidays sur Wikipédia : pourquoi j’ai décidé de valoriser des scientifiques',
    date: '2026-11-20',
    category: 'Analyses & Réflexions',
    source: 'Wikimedia Diff',
    project: 'Challenge 100 WikiDays',
    summary:
      'Retour analytique sur cent jours consécutifs de création d’articles encyclopédiques et sur le choix éditorial de documenter les parcours de scientifiques lauréats de l’ACFAS et du CNRS.',
    url: 'https://diff.wikimedia.org/fr/2026/11/20/100-wikidays-sur-wikipedia-pourquoi-jai-decide-de-valoriser-des-scientifiques/',
    image: '/src/assets/images/open_knowledge_archival_1797575718738.jpg',
    imageAlt: 'Illustration éditoriale d’archives scientifiques et de cartographie',
    imageCredit: 'Illustration éditoriale du portfolio',
  },
  {
    id: 'diff-sahel-biais-2026',
    title: 'Comment la bourse AWA a déconstruit mes biais sur le Sahel',
    date: '2026-07-22',
    category: 'Analyses & Réflexions',
    source: 'Wikimedia Diff (avec Code for Africa WiR Community)',
    project: 'AWA Digitalise Youth 2026',
    summary:
      'Réflexion critique sur la documentation des acteurs du numérique, de la paix et des droits humains au Niger et au Tchad, et sur les défis liés à la sous-médiatisation des sources.',
    url: 'https://diff.wikimedia.org/fr/2026/07/22/comment-la-bourse-awa-a-deconstruit-mes-biais-sur-le-sahel/',
    image: '/src/assets/images/climate_justice_landscape_1797575718779.jpg',
    imageAlt: 'Paysage agroforestier en Afrique de l’Ouest',
    imageCredit: 'Illustration éditoriale environnementale',
  },
  {
    id: 'diff-digitalise-youth-2026',
    title: 'Projet AWA Digitalise Youth 2026 : la jeunesse et les droits humains mieux sourcés face à l’intox',
    date: '2026-04-05',
    category: 'Articles & Récits Diff',
    source: 'Wikimedia Diff',
    project: 'AWA Digitalise Youth 2026',
    summary:
      'Présentation du lancement de la campagne au Bénin, au Niger et au Tchad, de la formation d’une vingtaine de novices à la vérification des sources et de la collaboration avec les communautés locales.',
    url: 'https://diff.wikimedia.org/fr/2026/04/05/projet-awa-digitalise-youth-2026-la-jeunesse-et-les-droits-humains-mieux-sources-face-a-lintox/',
    image: '/media/commons/Chado07_AWA_Fellow_2026.jpg',
    imageAlt: 'Abdel KARIM lors du programme AWA Digitalise Youth 2026',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY 3.0',
  },
  {
    id: 'diff-awa-inclusion-nov-2025',
    title: 'Projet AWA ou un engagement au profit de l’inclusion !',
    date: '2025-11-07',
    category: 'Rapports & Bilans',
    source: 'Wikimedia Diff',
    project: 'AWA Inclusion & Climate Justice 2025',
    summary:
      'Bilan des ateliers de fin de cycle à l’Université d’Abomey-Calavi et des sessions virtuelles entre le Bénin et la RDC, soulignant le rôle des patrouilles dans la qualité des articles.',
    url: 'https://diff.wikimedia.org/fr/2025/11/07/projet-awa-ou-un-engagement-au-profit-de-linclusion/',
    image: '/media/commons/_ditathon_de_Wiki_de_Wiki_Fon_du_5_septembre_2025.jpg',
    imageAlt: 'Éditathon avec la communauté WikiFon du Bénin',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY-SA 4.0',
  },
  {
    id: 'diff-diversite-linguistique-2025',
    title: 'Comment valoriser les femmes et les droits de l’Homme par la diversité linguistique ?',
    date: '2025-10-10',
    category: 'Analyses & Réflexions',
    source: 'Wikimedia Diff',
    project: 'AWA Inclusion & Climate Justice 2025',
    summary:
      'Analyse du travail multilingue mené en français, en fongbe et en lingala pour accroître la visibilité des femmes et des enjeux environnementaux sur Wikipédia et Wikidata.',
    url: 'https://diff.wikimedia.org/fr/2025/10/10/comment-valoriser-les-femmes-et-les-droits-de-lhomme-par-la-diversite-linguistique/',
    image: '/src/assets/images/biogeography_field_study_1797575716783.jpg',
    imageAlt: 'Milieu humide côtier et mangrove en Afrique de l’Ouest',
    imageCredit: 'Illustration documentaire biogéographique',
  },
  {
    id: 'diff-awa-action-sept-2025',
    title: 'Comment le projet AWA agit pour l’inclusion sur Wikipédia et ses projets frères ?',
    date: '2025-09-11',
    category: 'Rapports & Bilans',
    source: 'Wikimedia Diff',
    project: 'AWA Inclusion & Climate Justice 2025',
    summary:
      'Point d’étape chiffré à trois mois de mise en œuvre : plus d’une centaine de contenus enrichis et 56 contributions mensuelles en français, fongbe et lingala avec l’appui de WikiFon.',
    url: 'https://diff.wikimedia.org/fr/2025/09/11/comment-le-projet-awa-agit-pour-linclusion-sur-wikipedia-et-ses-projets-freres/',
    image: '/media/commons/Pastoralisme_au_Festival_international_de_G_ographie_2026.jpg',
    imageAlt: 'Conférence documentée sur Wikimedia Commons',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY-SA 4.0',
  },
  {
    id: 'diff-wikimania-nairobi-2025',
    title: 'De Cotonou à Nairobi : ce que m’a apporté Wikimania 2025',
    date: '2025-08-28',
    category: 'Articles & Récits Diff',
    source: 'Wikimedia Diff',
    project: 'Wikimania 2025',
    summary:
      'Témoignage personnel de sa première participation à la conférence internationale Wikimania au Kenya et mise en perspective avec son rôle d’organisateur de Wiki Loves Earth au Bénin.',
    url: 'https://diff.wikimedia.org/fr/2025/08/28/de-cotonou-a-nairobi-ce-que-ma-apporte-wikimania-2025/',
    image: '/src/assets/images/hero_topographic_atlas_1797575717465.jpg',
    imageAlt: 'Cartographie topographique de l’Afrique de l’Ouest',
    imageCredit: 'Composition cartographique éditoriale',
  },
  {
    id: 'diff-awa-inclusive-aout-2025',
    title: 'AWA pour une encyclopédie plus inclusive et équitable',
    date: '2025-08-20',
    category: 'Articles & Récits Diff',
    source: 'Wikimedia Diff',
    project: 'AWA Inclusion & Climate Justice 2025',
    summary:
      'Compte rendu des séances d’assistance et ateliers d’édition menés à Abomey-Calavi avec Boileau Behanzin et la communauté WikiFon du Bénin.',
    url: 'https://diff.wikimedia.org/fr/2025/08/20/awa-pour-une-encyclopedie-plus-inclusive-et-equitable/',
    image: '/media/commons/_ditathon_de_Wiki_de_Wiki_Fon_du_5_septembre_2025.jpg',
    imageAlt: 'Atelier de formation à l’édition Wikipédia au Bénin',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY-SA 4.0',
  },
  {
    id: 'diff-combler-biais-juil-2025',
    title: 'Combler les biais, enrichir le savoir par le Projet AWA',
    date: '2025-07-27',
    category: 'Articles & Récits Diff',
    source: 'Wikimedia Diff',
    project: 'AWA Inclusion & Climate Justice 2025',
    summary:
      'Premier article présentant les objectifs de la bourse AWA, les formations sur la traduction (avec Nanoyo88) et la nécessité de documenter les réalités d’Afrique australe en français.',
    url: 'https://diff.wikimedia.org/fr/2025/07/27/combler-les-biais-enrichir-le-savoir-par-le-projet-awa/',
    image: '/src/assets/images/biogeography_field_study_1797575716783.jpg',
    imageAlt: 'Écosystème naturel documenté',
    imageCredit: 'Illustration documentaire éditoriale',
  },
  {
    id: 'pdf-commons-aww-2026',
    title: 'Support pédagogique — Initiation à Wikimedia Commons (AWW 2026)',
    date: '2026-08-29',
    category: 'Supports pédagogiques PDF',
    source: 'Wikimedia Commons (PDF)',
    project: 'Africa Wiki Women Skill Up 2026',
    summary:
      'Présentation structurée couvrant le rôle de Wikimedia Commons, la gestion des licences libres, le téléversement de médias et la catégorisation.',
    url: 'https://commons.wikimedia.org/wiki/File:Introduction_%C3%A0_Commons.pptm_AWW_2026.pdf',
    image: '/media/commons/Seine___Vitry.jpg',
    imageAlt: 'Photographie documentaire Wikimedia Commons',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY 4.0',
  },
  {
    id: 'pdf-wikidata-2h',
    title: 'Support pédagogique — Initiation à Wikidata (2 heures)',
    date: '2026-03-15',
    category: 'Supports pédagogiques PDF',
    source: 'Wikimedia Commons (PDF)',
    project: 'Africa Wiki Women On-WikiSkills',
    summary:
      'Guide de formation pratique sur la création d’éléments Wikidata, les déclarations sourcées et l’articulation avec Wikipédia.',
    url: 'https://commons.wikimedia.org/wiki/File:Initiation_%C3%A0_Wikidata_2_heures.pptx.pdf',
    image: '/src/assets/images/open_knowledge_archival_1797575718738.jpg',
    imageAlt: 'Support d’archives et de structuration des savoirs',
    imageCredit: 'Illustration éditoriale',
  },
  {
    id: 'pdf-diffuser-donnees-wikidata',
    title: 'Présentation — Diffuser les données avec Wikidata',
    date: '2026-05-10',
    category: 'Supports pédagogiques PDF',
    source: 'Wikimedia Commons (PDF)',
    project: 'Formations données ouvertes',
    summary:
      'Présentation méthodologique consacrée à la structuration et à la diffusion des données publiques africaines via la base sémantique libre Wikidata.',
    url: 'https://commons.wikimedia.org/wiki/File:Diffuser_les_donn%C3%A9es_avec_WIkidata.pdf',
    image: '/src/assets/images/hero_topographic_atlas_1797575717465.jpg',
    imageAlt: 'Atlas cartographique et données géographiques',
    imageCredit: 'Illustration cartographique',
  },
];

export const TRAININGS_DATA: TrainingItem[] = [
  {
    id: 'aww-skillup-commons-2026',
    title: 'Initiation à Wikimedia Commons : téléversement de photos, vidéos et PDF',
    organization: 'Africa Wiki Women — Skill Up Workshop 2026',
    date: '29 août 2026 (17h00 UTC)',
    format: 'Atelier en ligne (Zoom · 2 heures), modéré par Mammysou17',
    audience: 'Contributrices et contributeurs francophones (débutants et intermédiaires)',
    objectives: [
      'Découvrir le fonctionnement et le rôle de Wikimedia Commons dans l’écosystème Wikimedia.',
      'Maîtriser les principes des licences libres et les règles de téléversement.',
      'Savoir renseigner descriptions, sources, catégories et métadonnées pour faciliter la réutilisation.',
    ],
    skillsCovered: [
      'Choix des licences Creative Commons',
      'Téléversement multi-formats (JPEG, WebM, PDF)',
      'Catégorisation et description structurée',
    ],
    supportLabel: 'Support PDF officiel sur Wikimedia Commons',
    supportUrl: 'https://commons.wikimedia.org/wiki/File:Introduction_%C3%A0_Commons.pptm_AWW_2026.pdf',
    documentedResults:
      'Atelier préparatoire à la campagne AWW d’août–septembre 2026 avec grille d’évaluation qualitative à 6 critères publiée sur Meta-Wiki.',
    image: '/media/commons/Seine___Vitry.jpg',
    imageAlt: 'Exemple de photographie documentaire géolocalisée sur Wikimedia Commons',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY 4.0',
  },
  {
    id: 'awa-digitalise-youth-trainings-2026',
    title: 'Vérification de l’information, Wikipédia & Wikidata pour la citoyenneté numérique',
    organization: 'African Wikipedian Alliance & Code for Africa (avec WikiFon & Wikimédiens du Niger)',
    date: 'Mars — Juillet 2026',
    format: 'Cycle hybride : webinaires thématiques, présentiel au Bénin et patrouilles en direct',
    audience: 'Cohorte d’environ 20 contributeurs novices (Bénin, Niger, Tchad)',
    objectives: [
      'Former à la recherche et à l’évaluation de sources fiables face à la désinformation.',
      'Initier à la création d’articles Wikipédia et à l’enrichissement d’éléments Wikidata sur les droits humains et la gouvernance numérique.',
    ],
    skillsCovered: [
      'Vérifiabilité et critères d’admissibilité encyclopédique',
      'Structuration d’éléments Wikidata',
      'Suivi par hashtag de campagne (#AWA-DY)',
    ],
    supportLabel: 'Page programme AWA Digitalise Youth sur Meta-Wiki',
    supportUrl: 'https://meta.wikimedia.org/wiki/Event:AWA_Digitalise_Youth_Fellow-KARIM_RACHAD_ABDEL',
    documentedResults:
      'Accompagnement continu de 20 novices sur 5 mois, organisation d’edit-a-thons et de data-a-thons ciblant le Niger, le Bénin et le Tchad.',
    image: '/media/commons/Chado07_AWA_Fellow_2026.jpg',
    imageAlt: 'Abdel KARIM lors des activités du programme AWA Digitalise Youth 2026',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY 3.0',
  },
  {
    id: 'awa-icj-cycle-2025',
    title: 'Cycle de formation : Traduction, Admissibilité, Wikification & Édition WikiFon',
    organization: 'AWA Inclusion & Climate Justice / Code for Africa / Wikimédiens du Bénin',
    date: 'Juin — Novembre 2025',
    format: 'Plus de 20 sessions : ateliers à Abomey-Calavi, Tanguiéta et webinaires internationaux',
    audience: 'Contributeurs du Bénin, de RDC, de Côte d’Ivoire et de Guinée Conakry',
    objectives: [
      'Maîtriser les techniques de traduction d’articles (co-animé avec Nanoyo88).',
      'Appliquer les critères généraux et spécifiques d’admissibilité sur Wikipédia.',
      'Développer la contribution en langue nationale fongbe et sur Wikidata.',
    ],
    skillsCovered: [
      'Techniques de traduction encyclopédique',
      'Critères d’admissibilité et sourçage',
      'Wikification et création de catégories sur Commons',
    ],
    supportLabel: 'Journal complet des sessions et enregistrements sur Meta-Wiki',
    supportUrl: 'https://meta.wikimedia.org/wiki/AWA_Inclusion_and_Climate_Justice_Project/Abdel_Karim',
    documentedResults:
      'Plus de 100 contenus enrichis collectivement sur les volets genre, inclusion et climat ; plus de 20 séances d’atelier et de patrouille documentées.',
    image: '/media/commons/_ditathon_de_Wiki_de_Wiki_Fon_du_5_septembre_2025.jpg',
    imageAlt: 'Atelier présentiel d’édition avec WikiFon du Bénin le 5 septembre 2025',
    imageCredit: 'Chado07 · Wikimedia Commons · CC BY-SA 4.0',
  },
  {
    id: 'aww-mentorship-wikidata-2025-2026',
    title: 'Mentorat francophone On-WikiSkills (Wikidata & Wikimedia Commons)',
    organization: 'Africa Wiki Women (AWW)',
    date: '2025 — 2026',
    format: 'Mentorat individuel et sessions collectives francophones',
    audience: 'Contributrices africaines francophones du programme On-WikiSkills',
    objectives: [
      'Accompagner la montée en autonomie technique sur Wikidata et Commons.',
      'Favoriser la documentation des femmes africaines et des savoirs locaux.',
    ],
    skillsCovered: [
      'Modélisation de données sur Wikidata',
      'Gestion documentaire sur Wikimedia Commons',
      'Rédaction sur Wikimedia Diff',
    ],
    supportLabel: 'Support PDF — Initiation à Wikidata (2 heures)',
    supportUrl: 'https://commons.wikimedia.org/wiki/File:Initiation_%C3%A0_Wikidata_2_heures.pptx.pdf',
    documentedResults:
      'Mentionné officiellement dans le tableau des mentors Meta et dans le bilan international publié sur Diff le 2 juin 2026.',
    image: '/media/commons/Angela_Tabiri.jpg',
    imageAlt: 'Documentation de femmes scientifiques sur les projets Wikimedia',
    imageCredit: 'Wikimedia Commons · Documentation de femmes scientifiques',
  },
];

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    year: '2024',
    period: 'Janvier — Février 2024',
    title: 'Débuts sur les projets Wikimedia',
    organization: 'Meta-Wiki, Wikipédia fr, Wikipédia en fon, Commons, Wikidata',
    description:
      'Création du compte Chado07 (26 janvier 2024) et démarrage d’une activité intensive multi-projets couvrant la géographie, les plantes, les parcs nationaux, la médecine et la représentation des femmes.',
    sourceLabel: 'GlobalUserInfo Wikimedia',
    sourceUrl: 'https://meta.wikimedia.org/wiki/Special:CentralAuth/Chado07',
  },
  {
    year: '2024',
    period: 'Septembre 2024',
    title: 'Lauréat du Wikiconcours (Équipe 14)',
    organization: 'Wikipédia en français',
    description:
      'Vainqueur du Prix par équipe (Équipe 14) et Deuxième du Prix par article avec les félicitations du jury pour l’article « Place des femmes dans la mafia et l’anti mafia ».',
    sourceLabel: 'Résultats officiels Wikiconcours septembre 2024',
    sourceUrl: 'https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Wikiconcours/septembre_2024/R%C3%A9sultats',
  },
  {
    year: '2025',
    period: '2025',
    title: 'Organisateur de Wiki Loves Earth au Bénin',
    organization: 'Wikimédiens du Bénin',
    description:
      'Coordination de l’édition béninoise du concours international photographique Wiki Loves Earth consacré aux aires naturelles et à la biodiversité.',
    sourceLabel: 'Wikimedia Diff (28 août 2025)',
    sourceUrl: 'https://diff.wikimedia.org/fr/2025/08/28/de-cotonou-a-nairobi-ce-que-ma-apporte-wikimania-2025/',
  },
  {
    year: '2025',
    period: 'Juin — Décembre 2025',
    title: 'Wikimédien en résidence & Boursier AWA Inclusion et Justice Climatique',
    organization: 'African Wikipedian Alliance & Code for Africa',
    description:
      'Animation de plus de 20 ateliers et webinaires (Bénin, RDC, Côte d’Ivoire, Guinée) pour combler les lacunes sur l’équité de genre, les droits humains et la justice climatique en Afrique australe.',
    sourceLabel: 'Page programme Meta-Wiki',
    sourceUrl: 'https://meta.wikimedia.org/wiki/AWA_Inclusion_and_Climate_Justice_Project/Abdel_Karim',
  },
  {
    year: '2025',
    period: 'Août 2025',
    title: 'Participation à Wikimania 2025 à Nairobi',
    organization: 'Wikimedia Foundation (Kenya)',
    description:
      'Première participation à la 20e conférence mondiale du mouvement Wikimedia, renforçant les coopérations panafricaines autour du savoir libre.',
    sourceLabel: 'Récit publié sur Diff',
    sourceUrl: 'https://diff.wikimedia.org/fr/2025/08/28/de-cotonou-a-nairobi-ce-que-ma-apporte-wikimania-2025/',
  },
  {
    year: '2026',
    period: 'Mars — Juillet 2026',
    title: 'Boursier & Coordinateur AWA Digitalise Youth 2026',
    organization: 'African Wikipedian Alliance & Code for Africa',
    description:
      'Coordination régionale (Bénin, Niger, Tchad) et encadrement d’environ 20 novices sur les enjeux de citoyenneté numérique, cybersécurité, protection des données et ODD 16.',
    sourceLabel: 'Page événement Meta-Wiki',
    sourceUrl: 'https://meta.wikimedia.org/wiki/Event:AWA_Digitalise_Youth_Fellow-KARIM_RACHAD_ABDEL',
  },
  {
    year: '2026',
    period: 'Juin — Août 2026',
    title: 'Mentor & Formateur Africa Wiki Women',
    organization: 'Africa Wiki Women (On-WikiSkills & Skill Up Workshop)',
    description:
      'Mentor francophone sur Wikidata et Commons, et formateur principal de l’atelier du 29 août 2026 consacré au téléversement sur Wikimedia Commons.',
    sourceLabel: 'Atelier AWW Août 2026 sur Meta',
    sourceUrl: 'https://meta.wikimedia.org/wiki/Event:Africa_Wiki_Women_Skill_Up_Workshop_2026/Ao%C3%BBt',
  },
  {
    year: '2026',
    period: 'Juillet — Novembre 2026',
    title: 'Challenge 100 WikiDays & Couverture du FIG 2026',
    organization: 'Wikimédiens du Bénin, Les sans pagEs & FIG Saint-Dié-des-Vosges',
    description:
      'Réalisation de 100 jours consécutifs de création d’articles consacrés notamment aux scientifiques ACFAS et CNRS, et couverture photographique du Festival international de Géographie en octobre 2026.',
    sourceLabel: 'Article bilan 100 WikiDays sur Diff',
    sourceUrl: 'https://diff.wikimedia.org/fr/2026/11/20/100-wikidays-sur-wikipedia-pourquoi-jai-decide-de-valoriser-des-scientifiques/',
  },
];
