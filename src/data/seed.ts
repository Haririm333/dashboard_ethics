export type DomainKey =
  | 'Chemicals'
  | 'Pollution/health'
  | 'Waste'
  | 'E-waste'
  | 'Governance'
  | 'Ethics';

export type EvidenceType = 'Published' | 'Derived';

export interface EvidenceRecord {
  id: string;
  metric: string;
  value: number;
  unit: string;
  year: number;
  region: string;
  domain: DomainKey;
  source: string;
  url: string;
  type: EvidenceType;
  formula?: string;
  verified: boolean;
  notes: string;
}

export interface RiskBenchmark {
  domain: Exclude<DomainKey, 'Ethics'>;
  label: string;
  evidenceId: string;
  benchmark: number;
  unit: string;
  description: string;
}

export interface CaseTimelineStep {
  year: string;
  event: string;
}

export interface CaseRecord {
  id: string;
  title: string;
  year: string;
  location: string;
  summary: string;
  keyFigures: string;
  lesson: string;
  linkedPrinciple: string;
  source: string;
  tags: string[];
  timeline: CaseTimelineStep[];
}

export type MilestoneStatus = 'Done' | 'Upcoming' | 'Needs check';

export interface GovernanceMilestone {
  id: string;
  date: string;
  title: string;
  location: string;
  summary: string;
  status: MilestoneStatus;
  lastChecked: string; // YYYY-MM-DD
  source: string;
  url: string;
}

export interface DecisionStepDef {
  id: 'identify' | 'assess' | 'consult' | 'act';
  stepNumber: number;
  title: string;
  keyQuestion: string;
  typicalAction: string;
  duties: string[];
}

export type RiskRating = 'Low' | 'Medium' | 'High';

export interface StepAssessment {
  answer: string;
  notes: string;
  riskRating: RiskRating;
}

export interface EthicalReview {
  id: string;
  projectName: string;
  stream: string;
  updatedAt: string;
  steps: Record<DecisionStepDef['id'], StepAssessment>;
  dutiesChecked: string[];
}

export interface PrincipleCardDef {
  id: string;
  title: string;
  description: string;
  evidenceId: string;
  targetRoute: string;
  targetLabel: string;
}

export type SlideColumn = 'To prepare' | 'Ready' | 'Rehearsed';

export interface SlideCard {
  id: string;
  order: number;
  title: string;
  column: SlideColumn;
  speakerNotes: string;
}

export interface FeedbackChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface SavedScenario {
  id: string;
  name: string;
  notes: string;
  ewasteRatePercent: number;
  wastePathway: 'bau' | 'prevention' | 'circular';
  chemMultiplier: number;
  createdAt: string;
}

export interface AppSettings {
  unitSystem: 'metric' | 'short';
  targetTalkMinutes: number;
}

export const TOPIC_COLORS: Record<DomainKey, string> = {
  Chemicals: '#1F5FBF',
  'Pollution/health': '#D64545',
  Waste: '#F2A93B',
  'E-waste': '#0E9F8E',
  Governance: '#7A5AF8',
  Ethics: '#334E68',
};

export const DOMAIN_TEXT_COLORS: Record<DomainKey, string> = {
  Chemicals: '#1F5FBF',
  'Pollution/health': '#B91C1C',
  Waste: '#9A5B00', // accessible dark amber for text on white
  'E-waste': '#0B7A6D',
  Governance: '#5B3FD9',
  Ethics: '#334E68',
};

export const SCENARIO_CONSTANTS = {
  ewasteMinRate: 10,
  ewasteMaxRate: 60,
  ewasteDefaultRate: 20,
  ewasteTargetRate: 60,
  chemMinMultiplier: 1.0,
  chemMaxMultiplier: 2.5,
  chemDefaultMultiplier: 2.0,
  readingWpm: 130,
  defaultTalkTargetMinutes: 15,
};

export const SEED_EVIDENCE: EvidenceRecord[] = [
  // Chemicals
  {
    id: 'chem-cap-2000',
    metric: 'Chemical production capacity (2000)',
    value: 1.2,
    unit: 'bn t',
    year: 2000,
    region: 'Global',
    domain: 'Chemicals',
    source: 'UNEP GCO II (2019)',
    url: 'https://www.unep.org/resources/report/global-chemicals-outlook-ii-legacies-innovative-solutions',
    type: 'Published',
    verified: true,
    notes: 'Global chemical production capacity baseline in 2000.',
  },
  {
    id: 'chem-cap-2017',
    metric: 'Chemical production capacity (2017)',
    value: 2.3,
    unit: 'bn t',
    year: 2017,
    region: 'Global',
    domain: 'Chemicals',
    source: 'UNEP GCO II (2019)',
    url: 'https://www.unep.org/resources/report/global-chemicals-outlook-ii-legacies-innovative-solutions',
    type: 'Published',
    verified: true,
    notes: 'Latest reported global chemical production capacity.',
  },
  {
    id: 'chem-cap-2030',
    metric: 'Chemical production capacity (2030 projected)',
    value: 4.6,
    unit: 'bn t',
    year: 2030,
    region: 'Global',
    domain: 'Chemicals',
    source: 'UNEP GCO II (2019)',
    url: 'https://www.unep.org/resources/report/global-chemicals-outlook-ii-legacies-innovative-solutions',
    type: 'Derived',
    formula: '2 x 2017 capacity (2 x 2.3 = 4.6 bn t)',
    verified: true,
    notes: 'UNEP projects global capacity to double from 2017 by 2030.',
  },
  {
    id: 'chem-ind-value',
    metric: 'Global chemical industry value',
    value: 5.0,
    unit: 'US$ trillion',
    year: 2017,
    region: 'Global',
    domain: 'Chemicals',
    source: 'UNEP GCO II (2019)',
    url: 'https://www.unep.org/resources/report/global-chemicals-outlook-ii-legacies-innovative-solutions',
    type: 'Published',
    verified: true,
    notes: 'Global chemical industry turnover / value in 2017.',
  },
  {
    id: 'chem-apac-share',
    metric: 'Asia-Pacific share of global chemical sales (2030)',
    value: 66.7,
    unit: '% (>2/3)',
    year: 2030,
    region: 'Asia-Pacific',
    domain: 'Chemicals',
    source: 'UNEP GCO II (2019)',
    url: 'https://www.unep.org/resources/report/global-chemicals-outlook-ii-legacies-innovative-solutions',
    type: 'Published',
    verified: true,
    notes: 'UNEP projects Asia-Pacific to exceed two-thirds of global chemical sales by 2030.',
  },
  {
    id: 'chem-reg-total',
    metric: 'Registered chemicals on global market',
    value: 350,
    unit: 'thousand',
    year: 2020,
    region: 'Global',
    domain: 'Chemicals',
    source: 'Wang et al. (2020) ES&T 54(5)',
    url: 'https://pubs.acs.org/doi/10.1021/acs.est.9b06379',
    type: 'Published',
    verified: true,
    notes: 'More than 350,000 chemicals and mixtures registered; roughly tripled from ~100,000 in 20 years.',
  },
  {
    id: 'chem-reg-prior',
    metric: 'Registered chemicals (~20 years earlier)',
    value: 100,
    unit: 'thousand',
    year: 2000,
    region: 'Global',
    domain: 'Chemicals',
    source: 'Wang et al. (2020) ES&T 54(5)',
    url: 'https://pubs.acs.org/doi/10.1021/acs.est.9b06379',
    type: 'Published',
    verified: true,
    notes: 'Approximate baseline ~20 years prior to 2020 inventory synthesis.',
  },
  {
    id: 'chem-id-conf',
    metric: 'Confidential chemical identities',
    value: 50,
    unit: 'thousand',
    year: 2020,
    region: 'Global',
    domain: 'Chemicals',
    source: 'Wang et al. (2020) ES&T 54(5)',
    url: 'https://pubs.acs.org/doi/10.1021/acs.est.9b06379',
    type: 'Published',
    verified: true,
    notes: '50,000+ chemicals claimed as confidential business information.',
  },
  {
    id: 'chem-id-ambig',
    metric: 'Ambiguous chemicals or mixtures',
    value: 70,
    unit: 'thousand',
    year: 2020,
    region: 'Global',
    domain: 'Chemicals',
    source: 'Wang et al. (2020) ES&T 54(5)',
    url: 'https://pubs.acs.org/doi/10.1021/acs.est.9b06379',
    type: 'Published',
    verified: true,
    notes: 'Up to 70,000 entries are poorly described mixtures or polymers.',
  },
  {
    id: 'chem-id-public',
    metric: 'Publicly identified chemicals',
    value: 230,
    unit: 'thousand',
    year: 2020,
    region: 'Global',
    domain: 'Chemicals',
    source: 'Wang et al. (2020) ES&T 54(5)',
    url: 'https://pubs.acs.org/doi/10.1021/acs.est.9b06379',
    type: 'Derived',
    formula: '350 - 50 - 70 (approx.)',
    verified: true,
    notes: 'Approximate count of publicly identified chemical substances derived by subtraction.',
  },

  // Pollution and Health
  {
    id: 'health-total-2019',
    metric: 'Premature deaths from all pollution (2019)',
    value: 9.0,
    unit: 'M deaths',
    year: 2019,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Accounts for 1 in 6 deaths worldwide. Cause sub-categories overlap.',
  },
  {
    id: 'health-air-2019',
    metric: 'Pollution deaths: Air pollution',
    value: 6.67,
    unit: 'M deaths',
    year: 2019,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Overlaps with other pollution categories; do not sum.',
  },
  {
    id: 'health-water-2019',
    metric: 'Pollution deaths: Water pollution',
    value: 1.36,
    unit: 'M deaths',
    year: 2019,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Overlaps with other pollution categories; do not sum.',
  },
  {
    id: 'health-lead-2019',
    metric: 'Pollution deaths: Lead exposure',
    value: 0.90,
    unit: 'M deaths',
    year: 2019,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Overlaps with other pollution categories; do not sum.',
  },
  {
    id: 'health-occ-2019',
    metric: 'Pollution deaths: Toxic occupational',
    value: 0.87,
    unit: 'M deaths',
    year: 2019,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Overlaps with other pollution categories; do not sum.',
  },
  {
    id: 'health-chem-2000',
    metric: 'Chemical-pollution deaths (2000)',
    value: 0.9,
    unit: 'M deaths',
    year: 2000,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Baseline for modern toxic chemical pollution mortality.',
  },
  {
    id: 'health-chem-2015',
    metric: 'Chemical-pollution deaths (2015)',
    value: 1.7,
    unit: 'M deaths',
    year: 2015,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Modern toxic chemical pollution mortality in 2015.',
  },
  {
    id: 'health-chem-2019',
    metric: 'Chemical-pollution deaths (2019)',
    value: 1.8,
    unit: 'M deaths',
    year: 2019,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Doubled from 0.9 M in 2000 to 1.8 M in 2019.',
  },
  {
    id: 'health-india-air',
    metric: 'India air-pollution deaths (2019)',
    value: 1.6,
    unit: 'M deaths',
    year: 2019,
    region: 'India',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Highest national air-pollution death count globally.',
  },
  {
    id: 'health-econ-loss',
    metric: 'Pollution economic loss (annual)',
    value: 4.6,
    unit: 'US$ trillion/yr',
    year: 2019,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Equivalent to 6.2% of global economic output.',
  },
  {
    id: 'health-econ-pct',
    metric: 'Pollution economic loss (% of global output)',
    value: 6.2,
    unit: '% of output',
    year: 2019,
    region: 'Global',
    domain: 'Pollution/health',
    source: 'Fuller et al. (2022) Lancet Planetary Health 6(6)',
    url: 'https://www.thelancet.com/journals/lanplh/article/PIIS2542-5196(22)00090-0/fulltext',
    type: 'Published',
    verified: true,
    notes: 'Lancet Commission estimate of global output loss.',
  },

  // Waste
  {
    id: 'waste-msw-2023',
    metric: 'Municipal solid waste generated (2023)',
    value: 2.1,
    unit: 'bn t',
    year: 2023,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: 'Some outlets say 2.3 bn t for 2023; seed uses UNEP GWMO 2024 figure of 2.1 bn t.',
  },
  {
    id: 'waste-msw-2050',
    metric: 'Municipal solid waste generated (2050 projected)',
    value: 3.8,
    unit: 'bn t',
    year: 2050,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: 'Projected 2050 municipal solid waste generation under current trends.',
  },
  {
    id: 'waste-cost-direct',
    metric: 'Waste cost: 2020 direct',
    value: 252,
    unit: 'US$ bn',
    year: 2020,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: '2020 prices.',
  },
  {
    id: 'waste-cost-hidden',
    metric: 'Waste cost: 2020 with hidden costs',
    value: 361,
    unit: 'US$ bn',
    year: 2020,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: '2020 prices including externalities (pollution, health, climate).',
  },
  {
    id: 'waste-cost-bau',
    metric: '2050 waste net annual cost: Business as usual',
    value: 640.3,
    unit: 'US$ bn',
    year: 2050,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: '2020 prices. Modelled scenario if nothing changes.',
  },
  {
    id: 'waste-cost-prev',
    metric: '2050 waste net annual cost: Prevention & management',
    value: 270.2,
    unit: 'US$ bn',
    year: 2050,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: '2020 prices. Modelled scenario with waste prevention and improved management.',
  },
  {
    id: 'waste-cost-circ',
    metric: '2050 waste net annual cost: Circular economy',
    value: -108.5,
    unit: 'US$ bn',
    year: 2050,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: '2020 prices. Negative cost indicates net economic gain of US$108.5 bn/yr.',
  },
  {
    id: 'waste-unctrl-pct',
    metric: 'Uncontrolled municipal waste share (2020)',
    value: 38,
    unit: '%',
    year: 2020,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: '38% of municipal solid waste (810 Mt) was dumped or burned uncontrolled in 2020.',
  },
  {
    id: 'waste-unctrl-2020',
    metric: 'Uncontrolled municipal waste volume (2020)',
    value: 810,
    unit: 'Mt',
    year: 2020,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: 'Equivalent to 38% of 2020 municipal solid waste.',
  },
  {
    id: 'waste-unctrl-2050',
    metric: 'Uncontrolled municipal waste volume (2050 BAU)',
    value: 1.6,
    unit: 'bn t',
    year: 2050,
    region: 'Global',
    domain: 'Waste',
    source: 'UNEP/ISWA GWMO (2024)',
    url: 'https://www.unep.org/resources/global-waste-management-outlook-2024',
    type: 'Published',
    verified: true,
    notes: 'Projected uncontrolled volume if nothing changes.',
  },

  // E-waste
  {
    id: 'ewaste-gen-2010',
    metric: 'E-waste generated (2010)',
    value: 34,
    unit: 'Mt',
    year: 2010,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Historical baseline.',
  },
  {
    id: 'ewaste-gen-2022',
    metric: 'E-waste generated (2022)',
    value: 62,
    unit: 'Mt',
    year: 2022,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Latest reported global e-waste generation.',
  },
  {
    id: 'ewaste-gen-2030',
    metric: 'E-waste generated (2030 projected)',
    value: 82,
    unit: 'Mt',
    year: 2030,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Projected global e-waste generation in 2030.',
  },
  {
    id: 'ewaste-rec-2010',
    metric: 'E-waste formally recycled (2010)',
    value: 8,
    unit: 'Mt',
    year: 2010,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Formally documented collection and recycling in 2010.',
  },
  {
    id: 'ewaste-rec-2022',
    metric: 'E-waste formally recycled (2022)',
    value: 13.8,
    unit: 'Mt',
    year: 2022,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Formally documented collection and recycling in 2022.',
  },
  {
    id: 'ewaste-rec-2030',
    metric: 'E-waste formally recycled (2030 BAU)',
    value: 16.4,
    unit: 'Mt',
    year: 2030,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Derived',
    formula: '20% BAU rate x 82 Mt = 16.4 Mt',
    verified: true,
    notes: 'Derived from projected 20% business-as-usual rate on 82 Mt generated.',
  },
  {
    id: 'ewaste-rate-world',
    metric: 'Formal e-waste recycling rate: World',
    value: 22.3,
    unit: '%',
    year: 2022,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Global documented formal collection and recycling rate in 2022.',
  },
  {
    id: 'ewaste-rate-europe',
    metric: 'Formal e-waste recycling rate: Europe',
    value: 42.8,
    unit: '%',
    year: 2022,
    region: 'Europe',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Highest regional formal e-waste recycling rate.',
  },
  {
    id: 'ewaste-rate-africa',
    metric: 'Formal e-waste recycling rate: Africa (<1%)',
    value: 1,
    unit: '% (<1%)',
    year: 2022,
    region: 'Africa',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Reported as under 1% (plotted as 1 for chart visibility, labelled <1%).',
  },
  {
    id: 'ewaste-xborder-mt',
    metric: 'Cross-border e-waste volume (2022)',
    value: 5.1,
    unit: 'Mt',
    year: 2022,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Transboundary e-waste flows in 2022.',
  },
  {
    id: 'ewaste-xborder-pct',
    metric: 'Cross-border e-waste high- to lower-income share',
    value: 65,
    unit: '%',
    year: 2022,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'About 65% of 5.1 Mt flowed from high-income to lower-income countries.',
  },
  {
    id: 'ewaste-benefit-60',
    metric: 'Net benefit at 60% e-waste recycling by 2030',
    value: 38,
    unit: 'US$ bn (>38 bn)',
    year: 2030,
    region: 'Global',
    domain: 'E-waste',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    url: 'https://ewastemonitor.info/',
    type: 'Published',
    verified: true,
    notes: 'Benefits exceed costs by more than US$38 bn if recycling reaches 60% by 2030.',
  },
];

export const RISK_BENCHMARKS: RiskBenchmark[] = [
  {
    domain: 'Chemicals',
    label: 'Chemicals',
    evidenceId: 'chem-cap-2030',
    benchmark: 5.0,
    unit: 'bn t',
    description: '2030 projected chemical capacity vs 5.0 bn t risk threshold',
  },
  {
    domain: 'Pollution/health',
    label: 'Health Impact',
    evidenceId: 'health-total-2019',
    benchmark: 10.0,
    unit: 'M deaths',
    description: '2019 premature pollution deaths vs 10.0 M annual threshold',
  },
  {
    domain: 'Waste',
    label: 'Waste',
    evidenceId: 'waste-cost-bau',
    benchmark: 700.0,
    unit: 'US$ bn',
    description: '2050 BAU annual waste cost vs US$700 bn threshold',
  },
  {
    domain: 'E-waste',
    label: 'E-waste',
    evidenceId: 'ewaste-gen-2030',
    benchmark: 100.0,
    unit: 'Mt',
    description: '2030 projected e-waste generated vs 100 Mt threshold',
  },
  {
    domain: 'Governance',
    label: 'Governance',
    evidenceId: 'chem-id-conf',
    benchmark: 100.0,
    unit: 'thousand confidential',
    description: 'Confidential chemical identities vs 100k transparency threshold',
  },
];

export const SEED_CASES: CaseRecord[] = [
  {
    id: 'case-bhopal',
    title: 'Bhopal Gas Tragedy',
    year: '1984',
    location: 'Bhopal, India',
    summary:
      'Catastrophic release of about 40 tonnes of methyl isocyanate (MIC) gas from a pesticide facility into surrounding densely populated neighbourhoods.',
    keyFigures:
      'About 40 t methyl isocyanate; more than 500,000 exposed; 3,787 official deaths (2,259 immediate); 574,366 injured compensated. Casualty counts disputed.',
    lesson:
      'Safety systems, preventive maintenance, and community risk disclosure cannot be traded for cost or schedule.',
    linkedPrinciple: 'Public Safety and Health',
    source: 'ARIA French Ministry for Ecological Transition (Bhopal)',
    tags: ['Acute release', 'Safety systems', 'Right to know'],
    timeline: [
      { year: 'Dec 1984', event: 'About 40 t methyl isocyanate released; >500,000 exposed' },
      { year: 'Immediate', event: '2,259 immediate deaths; 3,787 official deaths recorded' },
      { year: 'Claims', event: '574,366 injured compensated (casualty counts disputed)' },
    ],
  },
  {
    id: 'case-minamata',
    title: 'Minamata Mercury Poisoning',
    year: '1932–1968',
    location: 'Minamata, Japan',
    summary:
      'Chronic industrial discharge of methylmercury into Minamata Bay over 36 years caused severe neurological disease via bioaccumulation in seafood.',
    keyFigures:
      'Discharge 1932–1968 (36 years); source confirmed 1958; government acknowledged 1968; Convention adopted 2013, in force 2017 (153 Parties); about 3,000 certified patients, many more unrecognised. Casualty counts disputed.',
    lesson:
      'Delayed acknowledgement and suppressed hazard evidence impose multi-generational harm; polluters remain accountable.',
    linkedPrinciple: 'Honesty and Transparency',
    source: 'Japan Ministry of the Environment (Minamata)',
    tags: ['Chronic pollution', 'Bioaccumulation', 'Treaty'],
    timeline: [
      { year: '1932', event: 'Industrial methylmercury discharge begins' },
      { year: '1958', event: 'Research confirms industrial source' },
      { year: '1968', event: 'Government acknowledges cause; discharge stops (36 years)' },
      { year: '2013', event: 'Minamata Convention on Mercury adopted (81 years after first discharge)' },
      { year: '2017', event: 'Convention enters into force (153 Parties)' },
    ],
  },
];

export const SEED_MILESTONES: GovernanceMilestone[] = [
  {
    id: 'ms-punta',
    date: '20 Jun 2025',
    title: 'ISP-CWP formally established',
    location: 'Punta del Este, Uruguay',
    summary:
      'Independent intergovernmental science-policy panel on chemicals, waste and pollution established.',
    status: 'Done',
    lastChecked: '2026-12-01',
    source: 'UNEP ISP-CWP Portal',
    url: 'https://www.unep.org/isp-cwp',
  },
  {
    id: 'ms-geneva',
    date: '2–6 Feb 2026',
    title: 'First plenary session (ISP-CWP P1)',
    location: 'Geneva, Switzerland',
    summary:
      '127 members and 700+ participants attended; rules of procedure not agreed; no report adopted.',
    status: 'Done',
    lastChecked: '2026-12-01',
    source: 'IISD ENB ISP-CWP P1 summary (2026)',
    url: 'https://enb.iisd.org/',
  },
  {
    id: 'ms-bangkok',
    date: '1–3 Oct 2026',
    title: 'Informal technical meeting on draft rules',
    location: 'Bangkok, Thailand',
    summary:
      'Intersessional informal technical meeting on draft rules of procedure; outcome verification pending.',
    status: 'Needs check',
    lastChecked: '2026-10-05',
    source: 'UNEP ISP-CWP Portal',
    url: 'https://www.unep.org/isp-cwp',
  },
  {
    id: 'ms-nairobi',
    date: '3–7 May 2027',
    title: 'Resumed first session of the plenary',
    location: 'Nairobi, Kenya',
    summary:
      'Scheduled resumed first session at UNEP headquarters to finalise operational rules.',
    status: 'Upcoming',
    lastChecked: '2026-12-01',
    source: 'UNEP ISP-CWP Portal',
    url: 'https://www.unep.org/isp-cwp',
  },
];

export const FRAMEWORK_AT_A_GLANCE = [
  { label: 'Advice style', value: 'Policy-relevant, not policy-prescriptive' },
  { label: 'Sister bodies', value: 'IPCC and IPBES' },
  { label: 'Core mandate', value: 'Assess knowledge, identify options, catalyse action' },
];

export const DECISION_STEPS: DecisionStepDef[] = [
  {
    id: 'identify',
    stepNumber: 1,
    title: 'Identify',
    keyQuestion: 'Who could be harmed?',
    typicalAction: 'Hazard identification, lifecycle inventory',
    duties: ['Competence'],
  },
  {
    id: 'assess',
    stepNumber: 2,
    title: 'Assess',
    keyQuestion: 'Is there a safer way?',
    typicalAction: 'Risk assessment, green-chemistry substitution',
    duties: ['Safer substitution', 'Waste minimisation'],
  },
  {
    id: 'consult',
    stepNumber: 3,
    title: 'Consult',
    keyQuestion: 'Have affected people been heard?',
    typicalAction: 'Stakeholder engagement',
    duties: ['Right to know'],
  },
  {
    id: 'act',
    stepNumber: 4,
    title: 'Act and disclose',
    keyQuestion: 'Are we honest about the remaining risk?',
    typicalAction: 'Controls, monitoring, transparent reporting',
    duties: ['Honest reporting', 'Responsible disclosure'],
  },
];

export const ETHICS_DUTIES_ALL = [
  'Competence',
  'Safer substitution',
  'Waste minimisation',
  'Right to know',
  'Honest reporting',
  'Responsible disclosure',
];

export const OVERARCHING_RULES = ['Precaution', 'Accountability'];

export const ETHICAL_PRINCIPLES: PrincipleCardDef[] = [
  {
    id: 'pr-safety',
    title: 'Public Safety and Health',
    description: 'Place human life and public health ahead of cost or schedule.',
    evidenceId: 'health-total-2019',
    targetRoute: '/health',
    targetLabel: 'Open Health Impact chart',
  },
  {
    id: 'pr-stewardship',
    title: 'Environmental Stewardship',
    description: 'Prevent uncontrolled waste and design out persistent pollution.',
    evidenceId: 'waste-unctrl-pct',
    targetRoute: '/waste',
    targetLabel: 'Open Waste & E-waste view',
  },
  {
    id: 'pr-honesty',
    title: 'Honesty and Transparency',
    description: 'Disclose chemical identities, uncertainties, and residual hazards openly.',
    evidenceId: 'chem-id-conf',
    targetRoute: '/chemicals',
    targetLabel: 'Open Chemicals chart',
  },
  {
    id: 'pr-justice',
    title: 'Justice and Equity',
    description: 'Prevent shifting hazardous waste burdens onto lower-income regions.',
    evidenceId: 'ewaste-rate-africa',
    targetRoute: '/waste',
    targetLabel: 'Open E-waste equity chart',
  },
];

export const SEED_REVIEWS: EthicalReview[] = [
  {
    id: 'rev-seed-1',
    projectName: 'Capstone Solvent Substitution Audit',
    stream: 'Industrial chlorinated solvent stream',
    updatedAt: '2026-12-01',
    steps: {
      identify: {
        answer: 'Line operators, maintenance staff, and downstream municipal water users.',
        notes: 'Full CAS-level lifecycle inventory compiled against Wang et al. (2020) hazard flags.',
        riskRating: 'High',
      },
      assess: {
        answer: 'Aqueous bio-based degreasing reduces acute inhalation and persistent effluent.',
        notes: 'Requires closed-loop filtration; eliminates 85% volatile organic emissions.',
        riskRating: 'Medium',
      },
      consult: {
        answer: 'Operator safety committee and local municipal wastewater authority briefed.',
        notes: 'Worker right-to-know sheets posted in local language.',
        riskRating: 'Low',
      },
      act: {
        answer: 'Continuous VOC monitors installed; residual sludge composition published.',
        notes: 'Escalation path to independent safety officer documented.',
        riskRating: 'Low',
      },
    },
    dutiesChecked: [
      'Competence',
      'Safer substitution',
      'Waste minimisation',
      'Right to know',
      'Honest reporting',
      'Responsible disclosure',
    ],
  },
];

const SLIDE_TITLES = [
  'Title',
  'Why this matters',
  'Chemical growth',
  'Hidden chemicals',
  'Pollution deaths',
  'Waste',
  'E-waste',
  'Lessons from history',
  'ISP-CWP governance',
  'Principles',
  'Decision flow',
  'Challenges',
  'Way forward',
  'Conclusion',
  'References',
  'Thank you',
];

export const SEED_SLIDES: SlideCard[] = SLIDE_TITLES.map((title, index) => ({
  id: `slide-${index + 1}`,
  order: index + 1,
  title,
  column: index < 4 ? 'Rehearsed' : index < 10 ? 'Ready' : 'To prepare',
  speakerNotes: `Key talking points for ${title}: cite verified evidence from the register and link directly to engineering accountability under the 2025 ISP-CWP framework.`,
}));

export const SEED_FEEDBACK_CHECKLIST: FeedbackChecklistItem[] = [
  { id: 'fb-data', label: 'Add real data', done: true },
  { id: 'fb-graphs', label: 'Add graphs', done: true },
  { id: 'fb-narrative', label: 'Fix narrative', done: false },
];

export const SEED_SAVED_SCENARIOS: SavedScenario[] = [
  {
    id: 'scen-bau',
    name: 'Baseline BAU 2030/2050',
    notes: '20% e-waste recycling, BAU waste pathway, 2.0x chemical capacity.',
    ewasteRatePercent: 20,
    wastePathway: 'bau',
    chemMultiplier: 2.0,
    createdAt: '2026-12-01',
  },
  {
    id: 'scen-target',
    name: 'Circular Target Case',
    notes: '60% e-waste target (>US$38 bn net benefit) + Circular economy (-US$108.5 bn).',
    ewasteRatePercent: 60,
    wastePathway: 'circular',
    chemMultiplier: 1.5,
    createdAt: '2026-12-01',
  },
];

export const SEED_SETTINGS: AppSettings = {
  unitSystem: 'metric',
  targetTalkMinutes: SCENARIO_CONSTANTS.defaultTalkTargetMinutes,
};
