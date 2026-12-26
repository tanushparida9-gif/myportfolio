// Data-first portfolio content. Every fact reflects the supplied resume and profile notes.
// Privacy note: Date of birth, street address, and phone numbers are intentionally omitted.
export const profile = {
  name: 'Tanush Pradeep Parida',
  displayName: 'Tanush Parida',
  initials: 'TP',
  title: 'BBA Student · Finance Specialization',
  academicYear: '2026–27',
  institution: 'S P Jain School of Global Management',
  degree: 'Bachelor of Business Administration',
  specialization: 'Finance',
  careerDirection: 'Investment Banking',
  directionDetail:
    'Investment banking, equity research, corporate finance, valuation, and credit & risk management',
  headline: 'Building a disciplined foundation in finance and investment banking.',
  introduction:
    'First-year Bachelor of Business Administration student at S P Jain School of Global Management in Singapore (2026–27). A Class XII science background and hands-on equity research have shaped an analytical, evidence-led approach to business and financial markets.',
  location: 'Singapore',
  email: 'tanushparida9@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tanush-parida-270173435',
  linkedinLabel: 'linkedin.com/in/tanush-parida-270173435',
  resumeUrl: '/Tanush-Parida-Resume.pdf',
  resumeFileName: 'Tanush-Parida-Resume.pdf',
  resumeAsOf: 'December 2026',
};

export const heroHighlights = [
  { label: 'Program', value: 'BBA · Finance', meta: 'S P Jain · 2026–27' },
  { label: 'Equity Research', value: 'Keppel Ltd', meta: 'SGX: BN4 · HOLD' },
  { label: 'Target Focus', value: 'Investment Banking', meta: 'Valuation & Analysis' },
];

// Reverse chronological (most recent first)
export const milestones = [
  {
    year: 'Oct 2026',
    type: 'Research',
    title: 'CFA Institute Research Challenge',
    place: 'College Representative · Equity Research Team',
    detail:
      'Co-authored an equity research report on Keppel Ltd (SGX: BN4), dated 8 October 2026. Issued a HOLD recommendation with a target price of S$11.91 (13.5% indicated upside) using sum-of-the-parts and DCF valuation supported by comparable company, scenario, and sensitivity analysis.',
    tags: ['Keppel Ltd', 'DCF', 'SOTP', 'Equity Research'],
  },
  {
    year: '2026',
    type: 'Experience',
    title: 'Accounting Internship',
    place: 'ADA & Co. Chartered Accountants',
    detail:
      'Worked with accounting principles and standards, financial statement analysis, and financial ratios. Analyzed ledgers, trial balances, profit and loss accounts, and balance sheets; completed ratio analysis related to corporate loans and learned the principles of SGST and CGST.',
    tags: ['Financial Statements', 'Ratio Analysis', 'SGST / CGST'],
  },
  {
    year: '2024',
    type: 'Experience',
    title: '3D Design & Digital Fabrication Intern',
    place: 'STPI Labs / Fab Lab',
    detail:
      'Completed an internship in 3D designing and digital fabrication. Collaborated with the management team on project execution, technical documentation, and process optimization using AutoCAD and Blender.',
    tags: ['AutoCAD', 'Blender', 'Process Optimization'],
  },
  {
    year: '2026–27',
    type: 'Education',
    title: 'Bachelor of Business Administration (1st Year)',
    place: 'S P Jain School of Global Management · Singapore',
    detail:
      'Currently pursuing the BBA degree with a specialization in Finance. Building business, economic, and analytical foundations through core coursework and competitive equity research.',
    tags: ['Finance', 'Economics', 'Management'],
  },
  {
    year: '2026',
    type: 'Education',
    title: 'Class XII · Science & High School Diploma',
    place: 'Sai International School · CBSE, India',
    detail:
      'Completed the Class XII science stream, building a strong foundation in mathematics, physics, and chemistry along with quantitative reasoning, analytical thinking, and structured problem solving.',
    tags: ['Mathematics', 'Physics', 'Chemistry'],
  },
];

export const featuredResearch = {
  company: 'Keppel Ltd',
  ticker: 'SGX: BN4',
  program: 'CFA Institute Research Challenge',
  role: 'Co-Author · College Representative',
  reportDate: '8 October 2026',
  recommendation: 'HOLD',
  targetPrice: 'S$11.91',
  indicatedUpside: '13.5%',
  summary:
    'Co-authored an institutional-style equity research report evaluating Keppel Ltd (SGX: BN4) as part of the CFA Institute Research Challenge team. The valuation combined intrinsic and relative methodologies to arrive at a HOLD recommendation and S$11.91 target price.',
  methods: [
    {
      id: 'dcf',
      shortLabel: 'DCF',
      title: 'Discounted Cash Flow (DCF)',
      role: 'Intrinsic Valuation',
      description:
        'Modeled future cash generation to estimate intrinsic business value, forming one of the core valuation pillars supporting the Keppel Ltd recommendation.',
    },
    {
      id: 'sotp',
      shortLabel: 'SOTP',
      title: 'Sum-of-the-Parts (SOTP)',
      role: 'Multi-Segment Valuation',
      description:
        'Evaluated Keppel Ltd across its distinct business segments separately and aggregated segment values to better reflect a diversified corporate structure.',
    },
    {
      id: 'comps',
      shortLabel: 'Comps',
      title: 'Comparable Company Analysis',
      role: 'Relative Valuation',
      description:
        'Benchmarked Keppel Ltd against listed peers to cross-check implied valuation multiples and ground the target price in market context.',
    },
    {
      id: 'scenario',
      shortLabel: 'Scenario',
      title: 'Scenario Analysis',
      role: 'Risk Framing',
      description:
        'Evaluated alternative operating and market assumptions to examine how the investment thesis behaves across upside and downside paths.',
    },
    {
      id: 'sensitivity',
      shortLabel: 'Sensitivity',
      title: 'Sensitivity Analysis',
      role: 'Assumption Testing',
      description:
        'Stress-tested valuation outputs against shifts in key model inputs to identify the primary value drivers behind the S$11.91 target price.',
    },
  ],
};

export const coursework = [
  [
    'Business Communication',
    'Corporate writing, executive presentations, persuasive communication, and stakeholder engagement.',
  ],
  [
    'Principles of Management',
    'Organizational planning, leadership, strategic decision-making, and team coordination.',
  ],
  [
    'Digital Readiness in Business',
    'Digital transformation, data-driven workflows, emerging technologies, and digital strategy.',
  ],
  [
    'Microeconomics',
    'Supply and demand, market structures, consumer behavior, pricing, and resource allocation.',
  ],
  [
    'World Cultures',
    'Cross-cultural management, global business etiquette, and international perspectives.',
  ],
];

export const skills = [
  { id: 'financial-analysis', label: 'Financial analysis & modeling', group: 'Finance', level: 'Resume-listed', evidence: 'CFA Research Challenge equity report; accounting internship exposure to financial statements and ratios.' },
  { id: 'corporate-finance', label: 'Corporate finance & valuation', group: 'Finance', level: 'Resume-listed', evidence: 'Keppel Ltd (SGX: BN4) report using DCF, SOTP, comparable company, scenario, and sensitivity analysis.' },
  { id: 'market-risk', label: 'Market research & risk assessment', group: 'Finance', level: 'Resume-listed', evidence: 'Peer, scenario, and sensitivity analysis conducted within equity research.' },
  { id: 'finance-economics', label: 'Finance & economics', group: 'Finance', level: 'Developing', evidence: 'First-year BBA studies with Finance specialization and Microeconomics coursework.' },
  { id: 'quant-analysis', label: 'Quantitative & data analysis', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Class XII science background paired with business and financial statement analysis.' },
  { id: 'mathematics', label: 'Mathematics', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Science stream education and SOF International Mathematics Olympiad rankings (2022–2023).' },
  { id: 'physics', label: 'Physics', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Class XII CBSE science stream education.' },
  { id: 'chemistry', label: 'Chemistry', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Class XII CBSE science stream education.' },
  { id: 'critical-thinking', label: 'Analytical & critical thinking', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Applied across science coursework, accounting analysis, and debate.' },
  { id: 'problem-solving', label: 'Problem solving & decision making', group: 'Quantitative', level: 'Resume-listed', evidence: 'Science studies, business coursework, and cross-functional internship work.' },
  { id: 'microsoft-office', label: 'Microsoft Office (Excel, Word, PPT)', group: 'Tools', level: 'Intermediate–Advanced · self-described', evidence: 'Excel financial functions and pivot tables, Word, and PowerPoint for coursework and research.' },
  { id: 'google-workspace', label: 'Google Workspace', group: 'Tools', level: 'Intermediate–Advanced · self-described', evidence: 'Academic productivity, documentation, and team collaboration.' },
  { id: 'python', label: 'Python · data & financial scripting', group: 'Technology', level: 'Beginner–Intermediate · self-described', evidence: 'Programming knowledge listed on resume for data and financial scripting.' },
  { id: 'prompt-engineering', label: 'AI prompt engineering', group: 'Technology', level: 'Intermediate · self-described', evidence: 'Practical AI-assisted research and structured workflows.' },
  { id: 'vibe-coding', label: 'AI-assisted building', group: 'Technology', level: 'Intermediate · self-described', evidence: 'Hands-on building of web applications and digital tools.' },
  { id: 'english', label: 'English', group: 'Communication', level: 'Advanced · self-described', evidence: 'Academic writing, presentations, and SOF International English Olympiad ranking (2022).' },
  { id: 'communication', label: 'Business communication & speaking', group: 'Communication', level: 'Resume-listed', evidence: 'Coursework, executive presentations, and Ignited Minds debate club membership.' },
  { id: 'collaboration', label: 'Stakeholder collaboration', group: 'Leadership', level: 'Resume-listed', evidence: 'Internship teamwork, school event operations (Unwind & SAITED), and team coursework.' },
  { id: 'leadership', label: 'Leadership & team coordination', group: 'Leadership', level: 'Resume-listed', evidence: 'Principles of Management coursework and consecutive Chairman’s Club membership.' },
  { id: 'adaptability', label: 'Adaptability & motivated attitude', group: 'Leadership', level: 'Resume-listed', evidence: 'Transitioning from Class XII science to BBA finance, equity research, and accounting.' },
];

export const skillGroups = [
  { name: 'Finance & research', shortName: 'Finance', ids: ['financial-analysis', 'corporate-finance', 'market-risk', 'finance-economics'] },
  { name: 'Quantitative foundations', shortName: 'Quantitative', ids: ['quant-analysis', 'mathematics', 'physics', 'chemistry', 'critical-thinking', 'problem-solving'] },
  { name: 'Tools & technology', shortName: 'Tools & Tech', ids: ['microsoft-office', 'google-workspace', 'python', 'prompt-engineering', 'vibe-coding'] },
  { name: 'Communication & leadership', shortName: 'Communication', ids: ['english', 'communication', 'collaboration', 'leadership', 'adaptability'] },
];

export const qualities = [
  {
    id: 'curiosity',
    label: 'Curiosity',
    subtitle: 'Curiosity & continuous learning',
    detail:
      'Driven to understand how complex systems operate — spanning financial markets, history, naval architecture, science, and emerging technology.',
    anchorX: 50,
    anchorY: 13,
    side: 'left',
    topPercent: 13,
  },
  {
    id: 'analytical',
    label: 'Analytical Thinking',
    subtitle: 'Structured, quantitative reasoning',
    detail:
      'Built through a Class XII science foundation and strengthened through DCF, SOTP, peer, scenario, and sensitivity analysis in the Keppel Ltd equity report.',
    anchorX: 50,
    anchorY: 22,
    side: 'right',
    topPercent: 20,
  },
  {
    id: 'attention',
    label: 'Attention to Detail',
    subtitle: 'Precision across statements & models',
    detail:
      'Practiced while reviewing ledgers, trial balances, profit and loss accounts, and balance sheets during the ADA & Co. accounting internship.',
    anchorX: 67,
    anchorY: 42,
    side: 'right',
    topPercent: 48,
  },
  {
    id: 'discipline',
    label: 'Discipline',
    subtitle: 'Consistency over the long term',
    detail:
      'Reflected in consecutive Chairman’s Club membership from Class V through Class XII alongside sustained participation in academic Olympiads.',
    anchorX: 50,
    anchorY: 45,
    side: 'left',
    topPercent: 44,
  },
  {
    id: 'teamwork',
    label: 'Teamwork',
    subtitle: 'Collaboration & clear communication',
    detail:
      'Developed through co-authoring equity research, collaborating with management at STPI Labs, debate in Ignited Minds, and volunteering at Unwind and SAITED.',
    anchorX: 35,
    anchorY: 56,
    side: 'left',
    topPercent: 74,
  },
  {
    id: 'adaptability',
    label: 'Adaptability',
    subtitle: 'Cross-disciplinary flexibility',
    detail:
      'Comfortably moving from physics, AutoCAD, and Blender into corporate finance, accounting standards, and Singapore business studies.',
    anchorX: 57,
    anchorY: 70,
    side: 'right',
    topPercent: 78,
  },
];

export const achievements = [
  {
    title: 'SOF International Mathematics Olympiad',
    years: '2022 · 2023',
    detail: '2022: International 84, Zonal 51, School 2. 2023: International 690, Zonal 77.',
  },
  {
    title: 'SOF National Science Olympiad',
    years: '2022 · 2023',
    detail: '2022: National 96, Zonal 74, School 3. 2023: International 191, Zonal 10.',
  },
  {
    title: 'SOF International English Olympiad',
    years: '2022',
    detail: 'International 89, Zonal 47, School 16.',
  },
  {
    title: 'SOF International Social Studies Olympiad',
    years: '2023',
    detail: 'International 844, Zonal 178, School 6.',
  },
];

export const activities = [
  {
    title: 'Chairman’s Club',
    meta: 'Class V – XII',
    detail:
      'Consecutive membership in Sai International School’s academic society from Class V through Class XII.',
  },
  {
    title: 'Ignited Minds · Debate Club',
    meta: 'Public Speaking',
    detail: 'Active member of the school’s official debate club, building structured argumentation and poise.',
  },
  {
    title: 'Event Operations & Volunteering',
    meta: 'Unwind · SAITED',
    detail: 'Helped organize and execute flagship school events including Unwind and SAITED.',
  },
];

export const scholastics = [
  ['Class X', 'Pass'],
  ['Class XII', 'Pass'],
  ['SAT', 'Pass'],
  ['JEE', 'Pass'],
];

export const interests = [
  {
    id: 'history',
    title: 'History',
    detail: 'Exploring the economic, political, and strategic decisions that have shaped civilizations and institutions.',
  },
  {
    id: 'naval',
    title: 'Naval Architecture',
    detail: 'Studying how vessels are engineered, proportioned, and constructed to balance hydrodynamics, endurance, and purpose.',
  },
  {
    id: 'warships',
    title: 'Warships',
    detail: 'Following the evolution of naval vessels, fleet design, armor, propulsion, and maritime strategy across eras.',
  },
  {
    id: 'science',
    title: 'Science',
    detail: 'Curious about physical sciences and speculative world-building — favorite universes include Dune, Star Wars, and Warhammer 40,000.',
  },
  {
    id: 'technology',
    title: 'Technology',
    detail: 'Interested in digital workflows, Python scripting, AI-assisted building, and how engineering shapes modern business.',
  },
  {
    id: 'markets',
    title: 'Financial Markets',
    detail: 'Tracking equity valuation, macroeconomic shifts, capital allocation, and how businesses create long-term value.',
  },
];
