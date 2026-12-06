export interface AcademicLink {
  readonly id: 'email' | 'scholar' | 'orcid' | 'github' | 'linkedin';
  readonly label: string;
  readonly href: string;
  readonly displayText: string;
  readonly external: boolean;
}

export interface InstitutionAffiliation {
  readonly name: string;
  readonly shortName: string;
  readonly role: string;
  readonly url: string;
}

export interface ResearchPillar {
  readonly number: string;
  readonly title: string;
  readonly summary: string;
  readonly keywords: readonly string[];
}

export interface AcademicMilestone {
  readonly dateLabel: string;
  readonly headline: string;
  readonly detail: string;
}

export interface NavigationEntry {
  readonly label: string;
  readonly href: string;
}

export interface DoctoralResearchTopic {
  readonly title: string;
  readonly acronym: string;
  readonly period: string;
  readonly leadSummary: string;
  readonly motivation: string;
  readonly pillars: readonly ResearchPillar[];
}

export interface ScholarProfile {
  readonly fullName: string;
  readonly citationName: string;
  readonly shortName: string;
  readonly roleTitle: string;
  readonly location: string;
  readonly email: string;
  readonly bioParagraphs: readonly string[];
  readonly researchInterests: readonly string[];
  readonly affiliations: readonly InstitutionAffiliation[];
  readonly links: readonly AcademicLink[];
  readonly doctoralResearch: DoctoralResearchTopic;
  readonly milestones: readonly AcademicMilestone[];
  readonly navigation: readonly NavigationEntry[];
}

export const scholarProfile: ScholarProfile = {
  fullName: 'Deodato Vasconcelos Bastos Neto',
  citationName: 'Deodato V. Bastos Neto',
  shortName: 'Deodato Bastos',
  roleTitle: 'PhD Researcher in Machine Learning',
  location: 'France (Montpellier / Paris region)',
  email: 'dvasconcelosbastos@ina.fr',
  bioParagraphs: [
    'I am a PhD researcher in Machine Learning working on Interactive Latent Concept Retrieval (ILCR), jointly affiliated with the Institut National de l’Audiovisuel (INA), the IROKO team (Inria / LIRMM), and the University of Montpellier. While my primary application context is large-scale cultural heritage archives at INA, the methods are designed to generalize to broader visual collections.',
    'Before starting my doctorate, I completed the MVA Master of Science (Mathématiques, Vision, Apprentissage) at ENS Paris-Saclay alongside the Diplôme d’Ingénieur at École CentraleSupélec, following a B.Eng. in Computer Engineering from the Aeronautics Institute of Technology (ITA) in Brazil.',
  ],
  researchInterests: [
    'Interactive Multimodal Retrieval',
    'Vision-Language Models',
    'Active Learning & Relevance Feedback',
    'Bayesian Experimental Design',
    'Representation Learning',
    'Large-Scale Visual Collections',
  ],
  affiliations: [
    {
      name: 'Institut National de l’Audiovisuel',
      shortName: 'INA',
      role: 'PhD Researcher — Research Department',
      url: 'https://www.ina.fr/',
    },
    {
      name: 'IROKO (Inria / LIRMM)',
      shortName: 'IROKO',
      role: 'PhD Researcher — Data-Driven Machine Learning',
      url: 'https://www.lirmm.fr/',
    },
    {
      name: 'University of Montpellier',
      shortName: 'UM',
      role: 'Doctoral Candidate in Machine Learning',
      url: 'https://www.umontpellier.fr/',
    },
  ],
  links: [
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:dvasconcelosbastos@ina.fr',
      displayText: 'dvasconcelosbastos@ina.fr',
      external: false,
    },
    {
      id: 'scholar',
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=BFVtvNwAAAAJ&hl=en',
      displayText: 'Google Scholar',
      external: true,
    },
    {
      id: 'orcid',
      label: 'ORCID',
      href: 'https://orcid.org/0009-0004-3806-623X',
      displayText: '0009-0004-3806-623X',
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/DeodatoBastos',
      displayText: 'github.com/DeodatoBastos',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/deodato-bastos/',
      displayText: 'linkedin.com/in/deodato-bastos',
      external: true,
    },
  ],
  doctoralResearch: {
    title: 'Interactive Latent Concept Retrieval for Cultural Heritage Archives',
    acronym: 'ILCR',
    period: '2026 – 2029',
    leadSummary:
      'Studying how an interactive retrieval agent can progressively infer a user’s hidden, evolving semantic intent across multi-turn multimodal interactions over million-scale visual collections—motivated primarily by cultural heritage archives at INA, with broader applicability to domains such as large-scale scientific or biodiversity image datasets.',
    motivation:
      'Modern vision-language models have transformed direct text-to-image retrieval, yet exploratory search across massive visual collections rarely begins with a fully specified query. Whether exploring cultural heritage archives or other domain-specific image datasets, users often hold a partial or shifting mental representation of what they seek, and many images may satisfy the same underlying intent. Interactive Latent Concept Retrieval (ILCR) addresses this setting beyond single-turn reformulation or fixed single-target search.',
    pillars: [
      {
        number: '01',
        title: 'Controlled Multi-Turn Evaluation Benchmarks',
        summary:
          'Constructing reproducible benchmarks using large VLMs (such as Qwen3-VL) to derive rich semantic image descriptions, generate partially observed initial queries, and simulate multi-turn user feedback with ambiguity controlled in retrieval space and support for multi-target intents.',
        keywords: ['Qwen3-VL', 'Simulated Feedback', 'Multi-Target Trajectories'],
      },
      {
        number: '02',
        title: 'Uncertainty-Aware Multimodal Intent Modeling',
        summary:
          'Representing user intent as a dynamic probabilistic belief state conditioned on full interaction histories—combining scalable vision-language embeddings (SigLIP2) with fine-grained visual features (DINOv3) while handling compositional constraints, negation, and contradictory evidence.',
        keywords: ['Probabilistic Belief States', 'SigLIP2', 'DINOv3'],
      },
      {
        number: '03',
        title: 'Proactive Information-Gain Interaction',
        summary:
          'Enabling the retrieval agent to identify remaining uncertainty and actively choose the most informative next action—pairing VLM/LLM candidate actions (questions, visual comparisons, example requests) with a decision layer inspired by active learning and Bayesian experimental design.',
        keywords: ['Active Learning', 'Bayesian Experimental Design', 'Action Selection'],
      },
      {
        number: '04',
        title: 'Scalable Large-Collection Inference',
        summary:
          'Operating interactively across millions of images—from cultural heritage archives to other large-scale visual datasets—by combining pre-computed vector indexes and lightweight online belief updates with selective VLM reasoning and reranking on compact candidate sets.',
        keywords: ['Million-Scale Indexing', 'Online Updates', 'Selective Reranking'],
      },
    ],
  },
  milestones: [
    {
      dateLabel: 'Nov 2026',
      headline: 'Started PhD in Machine Learning',
      detail:
        'Joined INA, the IROKO team (Inria / LIRMM), and the University of Montpellier to work on Interactive Latent Concept Retrieval across large-scale visual collections, with cultural heritage archives as the primary application domain.',
    },
    {
      dateLabel: 'Oct 2026',
      headline: 'Completed M.Sc. MVA & CentraleSupélec Diplôme d’Ingénieur',
      detail:
        'Concluded graduate studies in Artificial Intelligence & Mathematics alongside my research internship at INA on cross-modal active learning for image retrieval.',
    },
    {
      dateLabel: 'May 2026',
      headline: 'Research Internship at INA',
      detail:
        'Developed cross-modal relevance feedback and lower-cost initial query strategies for archival image retrieval.',
    },
    {
      dateLabel: 'Oct 2024',
      headline: 'In-Person Presentation at IEEE SIoT 2024',
      detail:
        'Presented our IEEE publication on XGBoost-based computer vision for classroom attention monitoring at the Symposium on Internet of Things.',
    },
  ],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Research', href: '/research/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'CV', href: '/cv/' },
    { label: 'Contact', href: '/contact/' },
  ],
};
