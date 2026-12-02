export interface KpiItem {
  id: string;
  value: string;
  label: string;
  yearNote: string;
  source: string;
}

export interface DerivedNoteItem {
  id: string;
  label: string;
  value: string;
  formula: string;
  section: string;
  source: string;
}

export interface ChemCapacityDatum {
  year: string;
  value: number;
  unit: string;
  derived: boolean;
  displayLabel: string;
}

export interface ChemIdentityDatum {
  name: string;
  value: number;
  unit: string;
  derived: boolean;
  reportedNote: string;
  patternId: string;
}

export interface PollutionDeathTypeDatum {
  cause: string;
  deaths: number;
  unit: string;
  derived: boolean;
}

export interface ChemDeathTrendDatum {
  year: string;
  deaths: number;
  unit: string;
  derived: boolean;
}

export interface MswDatum {
  year: string;
  tonnes: number;
  unit: string;
  derived: boolean;
}

export interface WasteCostDatum {
  scenario: string;
  cost: number;
  unit: string;
  derived: boolean;
}

export interface EwasteCompareDatum {
  year: string;
  generated: number;
  recycled: number;
  recycledDerived: boolean;
  unit: string;
}

export interface EwasteRegionRateDatum {
  region: string;
  rate: number;
  displayLabel: string;
  unit: string;
  derived: boolean;
}

export interface Waste2050ScenarioDatum {
  scenario: string;
  netCost: number;
  displayLabel: string;
  unit: string;
  derived: boolean;
}

export interface TimelineEvent {
  year: number;
  label: string;
  detail: string;
}

export interface CaseStatItem {
  label: string;
  value: string;
}

export interface CaseStudyData {
  id: string;
  title: string;
  period: string;
  stats: CaseStatItem[];
}

export interface MilestoneItem {
  id: string;
  date: string;
  title: string;
  location: string;
  detail: string;
  statusTag?: string;
}

export interface DecisionStepItem {
  id: string;
  stepNumber: number;
  title: string;
  keyQuestion: string;
  typicalAction: string;
  engineerDuty: string;
}

export interface PrincipleLinkItem {
  id: string;
  title: string;
  evidenceSummary: string;
  targetChartId: string;
  targetChartLabel: string;
}

export interface SourceEntry {
  id: string;
  shortName: string;
  citation: string;
}

export const DASHBOARD_META = {
  title: 'Chemicals, Waste and Pollution: Evidence Dashboard',
  subtitle: 'Engineering ethics under the 2025 ISP-CWP framework',
  derivedToggleLabel: 'Show derived values',
};

export const KPI_ITEMS: KpiItem[] = [
  {
    id: 'kpi-pollution-deaths',
    value: '9.0 M',
    label: 'pollution deaths/yr',
    yearNote: '2019 (1 in 6 deaths)',
    source: 'Fuller et al. 2022',
  },
  {
    id: 'kpi-chem-deaths',
    value: '1.8 M',
    label: 'deaths from chemical pollution',
    yearNote: '2019',
    source: 'Fuller et al. 2022',
  },
  {
    id: 'kpi-chem-registered',
    value: '350,000+',
    label: 'chemicals registered',
    yearNote: 'Wang et al. 2020',
    source: 'Wang et al. 2020',
  },
  {
    id: 'kpi-ewaste-total',
    value: '62 Mt',
    label: 'e-waste',
    yearNote: '2022',
    source: 'Global E-waste Monitor 2024',
  },
  {
    id: 'kpi-ewaste-rate',
    value: '22.3%',
    label: 'e-waste formally recycled',
    yearNote: '2022 global rate',
    source: 'Global E-waste Monitor 2024',
  },
];

export const DERIVED_VALUES_LIST: DerivedNoteItem[] = [
  {
    id: 'drv-chem-2030',
    label: '2030 projected chemical production capacity',
    value: '4.6 billion tonnes*',
    formula: '2 × 2.3 billion tonnes (2017); UNEP projects doubling',
    section: 'Section A',
    source: 'UNEP Global Chemicals Outlook II (2019)',
  },
  {
    id: 'drv-chem-public',
    label: 'Publicly identified chemicals',
    value: '230 thousand* (approximate)',
    formula: '350 − 50 − 70 thousand',
    section: 'Section A',
    source: 'Wang et al. 2020',
  },
  {
    id: 'drv-ewaste-2030',
    label: '2030 projected e-waste formally recycled',
    value: '16.4 Mt*',
    formula: '20% business-as-usual rate × 82 Mt',
    section: 'Section C',
    source: 'Global E-waste Monitor 2024',
  },
  {
    id: 'drv-ewaste-whatif',
    label: '2030 what-if recycled e-waste',
    value: 'rate × 82 Mt*',
    formula: 'Illustrative arithmetic on 82 Mt projected 2030 total',
    section: 'Section C (What-if)',
    source: 'Global E-waste Monitor 2024',
  },
];

export const SECTION_A_DATA = {
  sectionTitle: 'Section A: Scale of the problem',
  capacityChart: {
    id: 'chart-chem-capacity',
    title: 'Global chemical production capacity (billion tonnes)',
    takeaway: 'Global production capacity nearly doubled from 2000 to 2017 and is projected to double again by 2030.',
    source: 'UNEP Global Chemicals Outlook II (2019)',
    unit: 'billion tonnes',
    contextNote:
      'Industry value: US$5 trillion (2017). Asia-Pacific is projected to account for more than two-thirds of global sales by 2030.',
    data: [
      { year: '2000', value: 1.2, unit: 'billion tonnes', derived: false, displayLabel: '1.2' },
      { year: '2017', value: 2.3, unit: 'billion tonnes', derived: false, displayLabel: '2.3' },
      { year: '2030 (projected)', value: 4.6, unit: 'billion tonnes', derived: true, displayLabel: '4.6*' },
    ] as ChemCapacityDatum[],
  },
  identityChart: {
    id: 'chart-chem-identity',
    title: 'Chemical identity transparency (thousands)',
    takeaway: 'More than 120,000 registered chemicals are either confidential or ambiguous mixtures, limiting public scrutiny.',
    source: 'Wang et al. 2020, Environ. Sci. Technol. 54(5)',
    centerNumber: '350,000',
    centerCaption: 'registered',
    unit: 'thousand chemicals',
    contextNote:
      'Chemical diversity roughly tripled in 20 years (about 100,000 to 350,000). Confidential: 50,000+; ambiguous/mixtures: up to 70,000.',
    data: [
      {
        name: 'Publicly identified*',
        value: 230,
        unit: 'thousand',
        derived: true,
        reportedNote: 'Derived = 350 − 50 − 70 (approximate)',
        patternId: 'pattern-hatch',
      },
      {
        name: 'Ambiguous or mixtures',
        value: 70,
        unit: 'thousand',
        derived: false,
        reportedNote: 'Up to 70,000',
        patternId: 'pattern-grey-mid',
      },
      {
        name: 'Confidential',
        value: 50,
        unit: 'thousand',
        derived: false,
        reportedNote: '50,000+',
        patternId: 'pattern-black',
      },
    ] as ChemIdentityDatum[],
  },
};

export const SECTION_B_DATA = {
  sectionTitle: 'Section B: Human cost',
  deathsByTypeChart: {
    id: 'chart-pollution-deaths',
    title: 'Deaths by pollution type, 2019 (millions)',
    takeaway: 'Pollution caused 9.0 million premature deaths in 2019 (1 in 6 deaths worldwide), led by air pollution.',
    source: 'Fuller et al. 2022, Lancet Planetary Health 6(6)',
    overlapNote: 'Categories overlap; do not sum them. Total pollution deaths: 9.0 M (1 in 6 deaths).',
    extraFact:
      'India air-pollution deaths (2019): 1.6 M (highest of any country). Economic loss: about US$4.6 trillion/yr (6.2% of global output), per Lancet Commission.',
    unit: 'million deaths',
    data: [
      { cause: 'Air', deaths: 6.67, unit: 'million deaths', derived: false },
      { cause: 'Water', deaths: 1.36, unit: 'million deaths', derived: false },
      { cause: 'Lead', deaths: 0.90, unit: 'million deaths', derived: false },
      { cause: 'Toxic occupational', deaths: 0.87, unit: 'million deaths', derived: false },
    ] as PollutionDeathTypeDatum[],
  },
  chemDeathsChart: {
    id: 'chart-chem-deaths',
    title: 'Chemical-pollution deaths (millions)',
    takeaway: 'Deaths attributed to toxic chemical pollution doubled between 2000 and 2019.',
    source: 'Fuller et al. 2022, Lancet Planetary Health 6(6)',
    unit: 'million deaths',
    data: [
      { year: '2000', deaths: 0.9, unit: 'million deaths', derived: false },
      { year: '2015', deaths: 1.7, unit: 'million deaths', derived: false },
      { year: '2019', deaths: 1.8, unit: 'million deaths', derived: false },
    ] as ChemDeathTrendDatum[],
  },
};

export const SECTION_C_DATA = {
  sectionTitle: 'Section C: Waste and e-waste',
  mswChart: {
    id: 'chart-msw',
    title: 'Municipal solid waste generation (billion tonnes)',
    takeaway: 'Municipal solid waste is projected to rise from 2.1 billion tonnes in 2023 to 3.8 billion tonnes by 2050.',
    source: 'UNEP/ISWA Global Waste Management Outlook 2024',
    unit: 'billion tonnes',
    editionNote: "Some outlets report 2.3 bn t for 2023; this dashboard uses UNEP's 2.1.",
    uncontrolledNote:
      'Uncontrolled waste: 38% (810 Mt) in 2020; about 1.6 billion t by 2050 if nothing changes.',
    data: [
      { year: '2023', tonnes: 2.1, unit: 'billion tonnes', derived: false },
      { year: '2050 (projected)', tonnes: 3.8, unit: 'billion tonnes', derived: false },
    ] as MswDatum[],
  },
  wasteCostChart: {
    id: 'chart-waste-cost',
    title: 'Annual global cost of waste (US$ billion, 2020 prices)',
    takeaway: 'Including hidden environmental and health costs increases the 2020 waste burden from US$252 bn to US$361 bn.',
    source: 'UNEP/ISWA Global Waste Management Outlook 2024',
    unit: 'US$ billion (2020 prices)',
    data: [
      { scenario: '2020 direct', cost: 252, unit: 'US$ billion', derived: false },
      { scenario: '2020 with hidden costs', cost: 361, unit: 'US$ billion', derived: false },
      { scenario: '2050 business as usual', cost: 640.3, unit: 'US$ billion', derived: false },
    ] as WasteCostDatum[],
  },
  ewasteCompareChart: {
    id: 'chart-ewaste-compare',
    title: 'E-waste generated vs formally recycled (million tonnes)',
    takeaway: 'E-waste generation is rising faster than formal collection, leaving 2030 BAU recycling at 16.4 Mt* of 82 Mt.',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    unit: 'million tonnes',
    data: [
      { year: '2010', generated: 34, recycled: 8, recycledDerived: false, unit: 'Mt' },
      { year: '2022', generated: 62, recycled: 13.8, recycledDerived: false, unit: 'Mt' },
      { year: '2030 (projected)', generated: 82, recycled: 16.4, recycledDerived: true, unit: 'Mt' },
    ] as EwasteCompareDatum[],
  },
  ewasteRateChart: {
    id: 'chart-ewaste-rate',
    title: 'Formal e-waste recycling rate, 2022 (%)',
    takeaway: 'Formal recycling reached 42.8% in Europe versus 22.3% globally and under 1% in Africa.',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    unit: '% formally recycled',
    crossBorderNote:
      'Cross-border movement (2022): 5.1 Mt; about 65% flowed from high-income to lower-income countries.',
    data: [
      { region: 'Europe', rate: 42.8, displayLabel: '42.8%', unit: '%', derived: false },
      { region: 'World', rate: 22.3, displayLabel: '22.3%', unit: '%', derived: false },
      { region: 'Africa', rate: 1, displayLabel: '<1%', unit: '%', derived: false },
    ] as EwasteRegionRateDatum[],
  },
  whatIfBox: {
    id: 'chart-ewaste-whatif',
    title: 'Interactive 2030 e-waste recycling what-if calculator',
    takeaway: 'Raising the 2030 formal recycling rate from 20% to 60% changes recycled volume from 16.4 Mt* to 49.2 Mt*.',
    disclaimer: 'Illustrative arithmetic, not a forecast.',
    source: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    projected2030GeneratedMt: 82,
    minRatePercent: 10,
    maxRatePercent: 60,
    defaultRatePercent: 20,
    targetRatePercent: 60,
    benefitExceedsCostsUsdBn: 38,
    targetNote:
      '60% case: UN/ITU report benefits exceeding costs by more than US$38 bn if recycling reaches 60% by 2030.',
  },
};

export const SECTION_D_DATA = {
  sectionTitle: 'Section D: Cost of waiting',
  scenariosChart: {
    id: 'chart-cost-waiting',
    title: '2050 global waste scenarios: net annual cost (US$ billion, 2020 prices)',
    takeaway: 'A circular economy flips waste from a US$640.3 bn annual cost under BAU to a US$108.5 bn net gain.',
    source: 'UNEP/ISWA Global Waste Management Outlook 2024',
    unit: 'US$ billion (2020 prices)',
    data: [
      {
        scenario: 'BAU',
        netCost: 640.3,
        displayLabel: '640.3',
        unit: 'US$ billion',
        derived: false,
      },
      {
        scenario: 'Waste prevention and management',
        netCost: 270.2,
        displayLabel: '270.2',
        unit: 'US$ billion',
        derived: false,
      },
      {
        scenario: 'Circular economy',
        netCost: -108.5,
        displayLabel: '-108.5 (net gain)',
        unit: 'US$ billion',
        derived: false,
      },
    ] as Waste2050ScenarioDatum[],
  },
};

export const SECTION_E_DATA = {
  sectionTitle: 'Section E: Lessons from history',
  timelineTitle: 'Minamata mercury timeline (1932–2017)',
  timelineTakeaway: '81 years passed between the first industrial mercury discharge and adoption of the Minamata Convention.',
  calloutValue: '81 years from first discharge to treaty',
  source: 'Ministry of the Environment, Japan',
  disputedFootnote: 'Footnote: casualty counts for both cases are disputed.',
  minamataTimeline: [
    { year: 1932, label: 'Discharge begins', detail: 'Methylmercury discharge starts (1932)' },
    { year: 1958, label: 'Source confirmed', detail: 'Research confirmed industrial source (1958)' },
    { year: 1968, label: 'Acknowledged & stopped', detail: 'Government acknowledgement; discharge stops after 36 years (1968)' },
    { year: 2013, label: 'Convention adopted', detail: 'Minamata Convention on Mercury adopted (2013)' },
    { year: 2017, label: 'Treaty in force', detail: 'Entered into force; 153 Parties (2017)' },
  ] as TimelineEvent[],
  caseStudies: [
    {
      id: 'case-bhopal',
      title: 'Bhopal',
      period: '1984',
      stats: [
        { label: 'Chemical released', value: 'About 40 t methyl isocyanate' },
        { label: 'Population exposed', value: 'More than 500,000 exposed' },
        { label: 'Official deaths', value: '3,787 official deaths (2,259 immediate)' },
        { label: 'Compensated injuries', value: '574,366 injured victims compensated' },
      ],
    },
    {
      id: 'case-minamata',
      title: 'Minamata',
      period: '1932–2017',
      stats: [
        { label: 'Discharge period', value: '1932 to 1968 (36 years)' },
        { label: 'Confirmation & recognition', value: 'Research confirmed 1958; government acknowledgement 1968' },
        { label: 'Treaty status', value: 'Convention adopted 2013, in force 2017, 153 Parties' },
        { label: 'Certified patients', value: 'About 3,000 certified patients, many more unrecognised' },
      ],
    },
  ] as CaseStudyData[],
};

export const SECTION_F_DATA = {
  sectionTitle: 'Section F: Governance',
  panelTitle: 'ISP-CWP milestone timeline',
  source: 'UNEP ISP-CWP Portal; IISD Earth Negotiations Bulletin (2026)',
  milestones: [
    {
      id: 'ms-1',
      date: '20 Jun 2025',
      title: 'Panel established',
      location: 'Punta del Este, Uruguay',
      detail: 'Intergovernmental Science-Policy Panel on Chemicals, Waste and Pollution established.',
    },
    {
      id: 'ms-2',
      date: '2–6 Feb 2026',
      title: 'First plenary',
      location: 'Geneva, Switzerland',
      detail: '127 members, 700+ participants; rules of procedure not agreed; no report adopted.',
    },
    {
      id: 'ms-3',
      date: '1–3 Oct 2026',
      title: 'Informal technical meeting',
      location: 'Bangkok, Thailand',
      detail: 'Informal technical meeting on draft rules of procedure.',
    },
    {
      id: 'ms-4',
      date: '3–7 May 2027',
      title: 'Resumed first session',
      location: 'Nairobi, Kenya',
      detail: 'Resumed first session of the ISP-CWP plenary.',
      statusTag: 'Next',
    },
  ] as MilestoneItem[],
  frameworkAtAGlance: {
    title: 'Framework at a glance',
    items: [
      { term: 'Mandate & advice style', detail: 'Policy-relevant, not policy-prescriptive' },
      { term: 'Sister bodies', detail: 'IPCC and IPBES' },
      { term: 'Scope', detail: 'Global chemicals, waste and pollution science-policy interface' },
    ],
  },
};

export const SECTION_G_DATA = {
  sectionTitle: 'Section G: Ethics in practice',
  flowTitle: 'Engineering decision flow (click or press Enter on any step)',
  overarchingRulesLabel: 'Overarching rules',
  overarchingRules: ['Precaution', 'Accountability'],
  steps: [
    {
      id: 'step-identify',
      stepNumber: 1,
      title: 'Identify',
      keyQuestion: 'Who could be harmed?',
      typicalAction: 'Hazard identification, lifecycle inventory',
      engineerDuty: 'Competence',
    },
    {
      id: 'step-assess',
      stepNumber: 2,
      title: 'Assess',
      keyQuestion: 'Is there a safer way?',
      typicalAction: 'Risk assessment, green-chemistry substitution',
      engineerDuty: 'Safer substitution, waste minimisation',
    },
    {
      id: 'step-consult',
      stepNumber: 3,
      title: 'Consult',
      keyQuestion: 'Have affected people been heard?',
      typicalAction: 'Stakeholder engagement',
      engineerDuty: 'Right to know',
    },
    {
      id: 'step-act',
      stepNumber: 4,
      title: 'Act and disclose',
      keyQuestion: 'Are we honest about the remaining risk?',
      typicalAction: 'Controls, monitoring, transparent reporting',
      engineerDuty: 'Honest reporting, responsible disclosure',
    },
  ] as DecisionStepItem[],
  principlesTitle: 'Core principles linked to dashboard evidence (click a principle to highlight chart)',
  principles: [
    {
      id: 'pr-safety',
      title: 'Public Safety and Health',
      evidenceSummary: '9.0 M pollution deaths/yr in 2019 (1 in 6 deaths worldwide); 1.8 M from chemical pollution.',
      targetChartId: 'chart-pollution-deaths',
      targetChartLabel: 'Deaths by pollution type (2019)',
    },
    {
      id: 'pr-stewardship',
      title: 'Environmental Stewardship',
      evidenceSummary: '2.1 bn t municipal solid waste (2023) rising to 3.8 bn t (2050); 38% uncontrolled in 2020.',
      targetChartId: 'chart-msw',
      targetChartLabel: 'Municipal solid waste generation',
    },
    {
      id: 'pr-honesty',
      title: 'Honesty and Transparency',
      evidenceSummary: '50,000+ confidential chemicals and up to 70,000 ambiguous/mixtures out of 350,000+.',
      targetChartId: 'chart-chem-identity',
      targetChartLabel: 'Chemical identity transparency',
    },
    {
      id: 'pr-justice',
      title: 'Justice and Equity',
      evidenceSummary: 'Formal e-waste recycling: 42.8% Europe vs <1% Africa; 65% of 5.1 Mt exported to lower-income countries.',
      targetChartId: 'chart-ewaste-rate',
      targetChartLabel: 'Formal e-waste recycling rate (2022)',
    },
  ] as PrincipleLinkItem[],
};

export const DATA_SOURCES: SourceEntry[] = [
  {
    id: 'src-gco2',
    shortName: 'UNEP Global Chemicals Outlook II (2019)',
    citation:
      'United Nations Environment Programme (2019). Global Chemicals Outlook II: From Legacies to Innovative Solutions.',
  },
  {
    id: 'src-wang',
    shortName: 'Wang et al. (2020)',
    citation:
      'Wang, Z., Walker, G. W., Muir, D. C. G., & Nagatani-Yoshida, K. (2020). Toward a Global Understanding of Chemical Pollution. Environmental Science & Technology, 54(5), 2575–2584.',
  },
  {
    id: 'src-fuller',
    shortName: 'Fuller et al. (2022)',
    citation:
      'Fuller, R., Landrigan, P. J., et al. (2022). Pollution and health: a progress update. The Lancet Planetary Health, 6(6), e535–e547.',
  },
  {
    id: 'src-gwmo',
    shortName: 'UNEP/ISWA Global Waste Management Outlook 2024',
    citation:
      'United Nations Environment Programme and International Solid Waste Association (2024). Global Waste Management Outlook 2024.',
  },
  {
    id: 'src-ewaste',
    shortName: 'Global E-waste Monitor 2024 (ITU/UNITAR)',
    citation:
      'Baldé, C. P., Kuehr, R., Yamamoto, T., et al. (2024). The Global E-waste Monitor 2024. ITU and UNITAR.',
  },
  {
    id: 'src-cases',
    shortName: 'Historical case records (Bhopal & Minamata)',
    citation:
      'French Ministry for the Ecological Transition BARPI/ARIA (Bhopal 1984); Ministry of the Environment, Government of Japan (Minamata Disease & Minamata Convention on Mercury).',
  },
  {
    id: 'src-ispcwp',
    shortName: 'ISP-CWP Governance Records (2025–2027)',
    citation:
      'UNEP ISP-CWP Secretariat Portal; Geneva Environment Network; IISD Earth Negotiations Bulletin (First Plenary, Geneva, 2–6 Feb 2026).',
  },
];
