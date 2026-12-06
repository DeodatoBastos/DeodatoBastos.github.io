export interface EducationRecord {
  readonly degree: string;
  readonly institution: string;
  readonly focus: string;
  readonly period: string;
  readonly metric?: string;
}

export interface ExperienceRecord {
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly category: 'research' | 'industry';
  readonly bullets: readonly string[];
}

export interface LeadershipRecord {
  readonly title: string;
  readonly organization: string;
  readonly period: string;
  readonly bullets: readonly string[];
}

export interface AwardRecord {
  readonly title: string;
  readonly event: string;
  readonly years: string;
  readonly details: string;
}

export interface SkillGroup {
  readonly label: string;
  readonly items: readonly string[];
}

export interface CurriculumVitaeData {
  readonly lastUpdated: string;
  readonly education: readonly EducationRecord[];
  readonly experience: readonly ExperienceRecord[];
  readonly leadership: readonly LeadershipRecord[];
  readonly awards: readonly AwardRecord[];
  readonly skills: readonly SkillGroup[];
  readonly languages: readonly string[];
}

export const curriculumVitae: CurriculumVitaeData = {
  lastUpdated: 'December 2026',
  education: [
    {
      degree: 'PhD in Machine Learning',
      institution: 'University of Montpellier (with INA & IROKO / LIRMM)',
      focus: 'Interactive Latent Concept Retrieval for Cultural Heritage Archives',
      period: 'Nov 2026 – Nov 2029',
    },
    {
      degree: 'Master of Science — MVA (Mathématiques, Vision, Apprentissage)',
      institution: 'ENS Paris-Saclay (ENS Cachan)',
      focus: 'Major in Artificial Intelligence & Mathematics',
      period: 'Sep 2025 – Oct 2026',
      metric: 'GPA: 3.70 / 4.00',
    },
    {
      degree: 'Master of Engineering (Diplôme d’Ingénieur)',
      institution: 'École CentraleSupélec',
      focus: 'Major in Artificial Intelligence — Research Track',
      period: 'Sep 2024 – Oct 2026',
      metric: 'GPA: 4.23 / 4.33',
    },
    {
      degree: 'Bachelor of Engineering in Computer Engineering',
      institution: 'Aeronautics Institute of Technology (ITA), Brazil',
      focus: 'Applied Mathematics Track',
      period: 'Jan 2021 – Jun 2024',
      metric: 'GPA: 3.69 / 4.00',
    },
  ],
  experience: [
    {
      role: 'PhD Researcher',
      organization: 'Institut National de l’Audiovisuel (INA) & IROKO (Inria / LIRMM)',
      period: 'Nov 2026 – Present',
      category: 'research',
      bullets: [
        'Investigating Interactive Latent Concept Retrieval (ILCR) for exploratory multimodal search over million-scale visual collections, with cultural heritage archives at INA as the primary application context.',
        'Designing VLM-driven multi-turn evaluation benchmarks, probabilistic multimodal belief states (SigLIP2, DINOv3), and information-gain interaction policies.',
      ],
    },
    {
      role: 'Researcher Intern',
      organization: 'Institut National de l’Audiovisuel (INA)',
      period: 'May 2026 – Oct 2026',
      category: 'research',
      bullets: [
        'Integrated cross-modal relevance feedback into an archival image retrieval engine using active learning.',
        'Proposed a lower-cost initial query formulation preserving retrieval performance compared to heavier, less realistic baselines.',
      ],
    },
    {
      role: 'Data Scientist / Research Intern',
      organization: 'Zoe Care',
      period: 'Jun 2025 – Aug 2025',
      category: 'research',
      bullets: [
        'Characterized limitations of RSSI and CSI metrics for signal quality estimation, demonstrating weak discriminative power for classification despite statistical correlations.',
        'Accelerated indoor localization training and accuracy by optimizing a Domain Adversarial Neural Network (DANN), decoupling learning parameters, and integrating recent literature.',
      ],
    },
    {
      role: 'Machine Learning Engineer Intern',
      organization: 'Visagio',
      period: 'May 2024 – Aug 2024',
      category: 'industry',
      bullets: [
        'Built a natural language-to-SQL translation tool prioritizing query accuracy and ethical compliance.',
        'Reduced codebase size by 25% and authored technical documentation to streamline onboarding and maintenance.',
        'Designed reusable LangChain agents with multi-LLM support for rapid database integration.',
      ],
    },
    {
      role: 'Summer Analytics Intern',
      organization: 'Kearney',
      period: 'Jan 2024 – Feb 2024',
      category: 'industry',
      bullets: [
        'Improved legal case classification accuracy by 60% using a Python BERT-based model supporting 30+ lawyers.',
        'Delivered structured case-type distributions to support project resource planning.',
      ],
    },
    {
      role: 'Software Engineer Intern',
      organization: 'House of Winds Renewable Energies',
      period: 'May 2023 – Dec 2023',
      category: 'industry',
      bullets: [
        'Reduced internal energy-trading search response time by 50% by building a Next.js, Node.js, and PostgreSQL web platform with nested dynamic forms.',
      ],
    },
  ],
  leadership: [
    {
      title: 'Team Lead & Core Developer — RoboCup Soccer Simulation 3D',
      organization: 'ITAndroids (ITA)',
      period: 'Mar 2021 – May 2024',
      bullets: [
        'Improved humanoid torso walking balance through metaheuristic optimization (CMA-ES) and refined dribbling via Finite State Machine design in Python and C/C++.',
        'Led a 9-member robotics research team for one year, coordinating task delegation, architecture, and competition preparation.',
      ],
    },
  ],
  awards: [
    {
      title: '1st Place — Latin America Robotics Competition (LARC)',
      event: 'RoboCup Soccer Simulation 3D League',
      years: '2022 & 2023',
      details:
        'Developed C/C++ decision-making modules for goalkeeper penalty defense, kick positioning, and ball-pursuit role selection.',
    },
  ],
  skills: [
    {
      label: 'Programming & Query',
      items: ['Python', 'C / C++', 'SQL', 'JavaScript / TypeScript'],
    },
    {
      label: 'ML & Scientific Stack',
      items: ['PyTorch', 'NumPy', 'SciPy', 'scikit-learn', 'Transformers', 'Pandas'],
    },
    {
      label: 'Research Areas',
      items: [
        'Multimodal Retrieval',
        'Vision-Language Models',
        'Active Learning',
        'Domain Adaptation',
        'Metaheuristic Optimization',
      ],
    },
  ],
  languages: ['English', 'French', 'Portuguese'],
};
