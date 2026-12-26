// Data-first portfolio content. Every fact reflects the supplied resume and profile notes.
// Privacy note: Date of birth, street address, and phone numbers are intentionally omitted.
export const profile = {
  name: 'Tanush Pradeep Parida',
  displayName: 'Tanush Parida',
  initials: 'TP',
  title: 'BBA Student · Finance Specialization',
  academicYear: '2026–2030',
  graduation: '2030',
  institution: 'S P Jain School of Global Management',
  degree: 'Bachelor of Business Administration',
  specialization: 'Finance',
  careerDirection: 'Investment Banking',
  directionDetail:
    'investment banking, equity research, corporate finance, valuation, and credit risk',
  headline: 'BBA finance student pursuing investment banking.',
  introduction:
    'I study finance at S P Jain School of Global Management in Singapore. I co-authored an equity research report on Keppel Ltd and analyzed financial statements during my internship at ADA & Co.',
  location: 'Singapore',
  email: 'tanushparida9@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tanush-parida-270173435',
  linkedinLabel: 'linkedin.com/in/tanush-parida-270173435',
  resumeUrl: '/Tanush-Parida-Resume.pdf',
  resumeFileName: 'Tanush-Parida-Resume.pdf',
  resumeAsOf: 'December 2026',
};

export const heroHighlights = [
  { label: 'Program', value: 'BBA · Finance', meta: 'S P Jain · 2026–2030' },
  { label: 'Equity Research', value: 'Keppel Ltd', meta: 'CFA Institute Research Challenge' },
  { label: 'Accounting Internship', value: 'ADA & Co.', meta: 'Corporate loan analysis · 2026' },
];

// Reverse chronological (most recent first)
export const milestones = [
  {
    year: 'Oct 2026',
    type: 'Research',
    title: 'CFA Institute Research Challenge',
    place: 'College Representative · Equity Research Team',
    detail:
      'Represented my college on the team that valued Keppel Ltd (SGX: BN4). Our report combined discounted cash flow and sum-of-the-parts valuations with peer comparisons, scenario analysis and sensitivity testing.',
    tags: ['Keppel Ltd', 'DCF', 'SOTP', 'Equity Research'],
  },
  {
    year: '2026',
    type: 'Experience',
    title: 'Accounting Intern',
    place: 'ADA & Co. Chartered Accountants',
    detail:
      'Analyzed financial ratios for corporate loans. Reviewed ledgers, trial balances, income statements and balance sheets, and studied how state and central GST apply to transactions.',
    tags: ['Financial Statements', 'Ratio Analysis', 'SGST / CGST'],
  },
  {
    year: '2024',
    type: 'Experience',
    title: '3D Design & Digital Fabrication Intern',
    place: 'STPI Labs / Fab Lab',
    detail:
      'Used AutoCAD and Blender for 3D design and digital fabrication. Worked with the management team on project delivery, technical documentation and process improvements.',
    tags: ['AutoCAD', 'Blender', 'Process Optimization'],
  },
  {
    year: profile.academicYear,
    type: 'Education',
    title: 'Bachelor of Business Administration',
    place: 'S P Jain School of Global Management · Singapore',
    detail:
      'Expected graduation in 2030. Studying microeconomics, management and business communication alongside the CFA Institute Research Challenge.',
    tags: ['Finance', 'Economics', 'Management'],
  },
  {
    year: '2026',
    type: 'Education',
    title: 'Class XII · Science',
    place: 'Sai International School · CBSE, India',
    detail:
      'Studied mathematics, physics, chemistry and English before moving into business and finance.',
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
    'Our team valued Keppel’s businesses separately and compared the results with a cash flow valuation and listed peers. We tested how changes in our assumptions affected the target price. The figures reflect our October 2026 report.',
  methods: [
    {
      id: 'dcf',
      shortLabel: 'DCF',
      title: 'Discounted Cash Flow (DCF)',
      role: 'Intrinsic Valuation',
      description:
        'We discounted projected future cash flows to estimate what Keppel’s operations were worth at the time of the report.',
    },
    {
      id: 'sotp',
      shortLabel: 'SOTP',
      title: 'Sum-of-the-Parts (SOTP)',
      role: 'Multi-Segment Valuation',
      description:
        'We valued each business segment separately, then added those estimates to calculate a value for the group.',
    },
    {
      id: 'comps',
      shortLabel: 'Comps',
      title: 'Comparable Company Analysis',
      role: 'Relative Valuation',
      description:
        'We compared Keppel’s valuation multiples with those of listed peers to check how our estimate compared with market prices.',
    },
    {
      id: 'scenario',
      shortLabel: 'Scenario',
      title: 'Scenario Analysis',
      role: 'Upside & Downside',
      description:
        'We assessed how stronger or weaker operating and market conditions could change our valuation.',
    },
    {
      id: 'sensitivity',
      shortLabel: 'Sensitivity',
      title: 'Sensitivity Analysis',
      role: 'Assumption Testing',
      description:
        'We varied key inputs to see which assumptions had the greatest effect on our S$11.91 target price.',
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
  { id: 'financial-analysis', label: 'Financial analysis & modeling', group: 'Finance', level: 'Developing', evidence: 'Reviewed financial statements and calculated corporate loan ratios at ADA & Co. Contributed to the Keppel valuation for the CFA Institute Research Challenge.' },
  { id: 'corporate-finance', label: 'Corporate finance & valuation', group: 'Finance', level: 'Equity research', evidence: 'Co-authored the Keppel report using cash flow, segment and peer valuations.' },
  { id: 'market-risk', label: 'Market research & risk', group: 'Finance', level: 'Equity research', evidence: 'Compared Keppel with listed peers and tested scenarios and assumptions in the valuation model.' },
  { id: 'finance-economics', label: 'Finance & economics', group: 'Finance', level: 'Developing', evidence: 'My BBA studies include finance and microeconomics.' },
  { id: 'quant-analysis', label: 'Quantitative analysis', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Applied my mathematics background to financial ratios and valuation assumptions.' },
  { id: 'mathematics', label: 'Mathematics', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Ranked 84th internationally in the 2022 SOF International Mathematics Olympiad and 690th in 2023.' },
  { id: 'physics', label: 'Physics', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Studied physics in the CBSE science stream through Class XII.' },
  { id: 'chemistry', label: 'Chemistry', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Studied chemistry in the CBSE science stream through Class XII.' },
  { id: 'critical-thinking', label: 'Critical thinking', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Compared different approaches to valuing Keppel and explored how changes in assumptions affected the result.' },
  { id: 'problem-solving', label: 'Problem solving', group: 'Quantitative', level: 'Internship experience', evidence: 'Worked with the STPI Labs team on technical documentation and process improvements.' },
  { id: 'microsoft-office', label: 'Microsoft Office', group: 'Tools', level: 'Intermediate–Advanced · self-described', evidence: 'Used Excel, Word and PowerPoint for coursework, analysis and presentations.' },
  { id: 'google-workspace', label: 'Google Workspace', group: 'Tools', level: 'Intermediate–Advanced · self-described', evidence: 'Used shared documents and spreadsheets to collaborate on academic work.' },
  { id: 'python', label: 'Python', group: 'Technology', level: 'Beginner–Intermediate · self-described', evidence: 'Studied Python programming and am developing my skills in data analysis.' },
  { id: 'prompt-engineering', label: 'AI prompt engineering', group: 'Technology', level: 'Intermediate · self-described', evidence: 'Write and refine prompts for AI-assisted research and everyday tasks.' },
  { id: 'vibe-coding', label: 'AI-assisted development', group: 'Technology', level: 'Intermediate · self-described', evidence: 'Use AI coding tools to build websites and applications.' },
  { id: 'english', label: 'English', group: 'Communication', level: 'Advanced · self-described', evidence: 'Ranked 89th internationally in the 2022 SOF International English Olympiad. My coursework includes business writing and presentations.' },
  { id: 'communication', label: 'Business communication', group: 'Communication', level: 'Coursework & debate', evidence: 'Studied executive presentations and persuasive writing, and took part in the Ignited Minds debate club.' },
  { id: 'collaboration', label: 'Collaboration', group: 'Leadership', level: 'Team projects', evidence: 'Co-authored the Keppel report with my college team and helped organize Unwind and SAITED at school.' },
  { id: 'leadership', label: 'Leadership & coordination', group: 'Leadership', level: 'Coursework & events', evidence: 'Studied planning and team coordination in Principles of Management and helped organize two school events.' },
  { id: 'adaptability', label: 'Adaptability', group: 'Leadership', level: 'Education & internships', evidence: 'Moved from science and digital fabrication into accounting and equity research.' },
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
      'I like tracing how decisions play out over time, from the design of a ship to the way a business invests its capital.',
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
      'In our Keppel report, we compared cash flow estimates with the value of individual business segments and with listed peers.',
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
      'At ADA & Co., I reviewed ledgers, trial balances, income statements and balance sheets as part of my accounting internship.',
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
      'I maintained Chairman’s Club membership from Class V through Class XII and competed in academic Olympiads in 2022 and 2023.',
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
      'I helped organize Unwind and SAITED at school. At university, I worked with my college team to write the Keppel report.',
    anchorX: 35,
    anchorY: 56,
    side: 'left',
    topPercent: 74,
  },
  {
    id: 'trait-adaptability',
    label: 'Adaptability',
    subtitle: 'Cross-disciplinary flexibility',
    detail:
      'My first internship involved 3D design and fabrication. In my next one, I learned to analyze accounting records and financial ratios.',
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
    detail: 'I’m drawn to the political and economic choices behind turning points in history.',
  },
  {
    id: 'naval',
    title: 'Naval Architecture',
    detail: 'I’m fascinated by how a ship’s purpose shapes its hull, proportions and construction.',
  },
  {
    id: 'warships',
    title: 'Warships',
    detail: 'I like comparing warships across eras and seeing how armor and propulsion changed naval strategy.',
  },
  {
    id: 'science',
    title: 'Science Fiction',
    detail: 'Dune, Star Wars and Warhammer 40,000 are three of my favorite fictional worlds.',
  },
  {
    id: 'technology',
    title: 'Technology',
    detail: 'I experiment with Python and AI coding tools to build websites and small applications.',
  },
  {
    id: 'markets',
    title: 'Financial Markets',
    detail: 'I’m interested in how companies invest their capital and how investors value those decisions.',
  },
];
