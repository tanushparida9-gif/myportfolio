// Content is intentionally data-first. Update the arrays below when the resume changes;
// the timeline, globe/tree, awards, and interests render from these records.
// Resume facts and user-provided profile notes are kept distinct in the labels below.
export const profile = {
  name: 'Tanush Pradeep Parida',
  displayName: 'Tanush Parida',
  title: 'BBA Student · Aspiring Finance Professional',
  direction: 'Investment banking, financial analysis, corporate finance, valuation, and credit & risk management',
  tagline: 'Scientific reasoning. Financial questions. A wider view of the world.',
  introduction:
    'First-year Bachelor of Business Administration student at S P Jain School of Global Management in Singapore. A Class XII science background and hands-on finance research have shaped an interest in analytical, evidence-led work.',
  location: 'Singapore',
  email: 'tanushparida9@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tanush-parida-270173435',
  linkedinLabel: 'linkedin.com/in/tanush-parida-270173435',
  resumeAsOf: 'December 2026',
};

export const milestones = [
  {
    year: '2024',
    type: 'Experience',
    title: '3D Design & Digital Fabrication',
    place: 'STPI Labs / Fab Lab',
    detail: 'Internship in 3D designing and digital fabrication. Worked with the management team on project execution, technical documentation, and process optimization; used AutoCAD and Blender.',
    tags: ['AutoCAD', 'Blender', 'Digital fabrication'],
  },
  {
    year: '2026',
    type: 'Education',
    title: 'Class XII · Science',
    place: 'Sai International School · CBSE, India',
    detail: 'Completed the Class XII science stream. The resume describes a foundation in mathematics and sciences, quantitative reasoning, analytical thinking, and structured problem solving.',
    tags: ['Mathematics', 'Physics', 'Chemistry'],
  },
  {
    year: '2026',
    type: 'Education',
    title: 'Bachelor of Business Administration',
    place: 'S P Jain School of Global Management · Singapore',
    detail: 'First-year BBA student, currently pursuing the degree. Building business and finance knowledge through coursework and research.',
    tags: ['Business', 'Finance', 'Economics'],
  },
  {
    year: '2026',
    type: 'Research',
    title: 'CFA Institute Research Challenge',
    place: 'College representative · Equity Research',
    detail: 'Co-authored an equity research report on Keppel Ltd (SGX: BN4), dated 8 October 2026. The team issued a HOLD recommendation and S$11.91 target price, citing 13.5% upside. Valuation used sum-of-the-parts and DCF, supported by peer, scenario, and sensitivity analysis.',
    tags: ['Keppel Ltd', 'DCF', 'Sum-of-the-parts'],
  },
  {
    year: '2026',
    type: 'Experience',
    title: 'Accounting Internship',
    place: 'ADA & Co. Chartered Accountants',
    detail: 'Worked with accounting principles and standards, financial statement analysis, and financial ratios. Analyzed ledgers, trial balances, profit and loss accounts, and balance sheets; completed ratio analysis related to corporate loans and learned the principles of SGST and CGST.',
    tags: ['Financial statements', 'Ratio analysis', 'SGST / CGST'],
  },
];

export const coursework = [
  ['Business Communication', 'Corporate writing, executive presentations, persuasive communication, and stakeholder engagement'],
  ['Principles of Management', 'Organizational planning, leadership, strategic decision-making, and team coordination'],
  ['Digital Readiness in Business', 'Digital transformation, data-driven workflows, emerging technologies, and digital strategy'],
  ['Microeconomics', 'Supply and demand, market structures, consumer behavior, pricing, and resource allocation'],
  ['World Cultures', 'Cross-cultural management, global business etiquette, and international perspectives'],
];

export const skills = [
  { id: 'financial-analysis', label: 'Financial analysis & modeling', group: 'Finance', level: 'Resume-listed', evidence: 'Research Challenge equity report; accounting internship exposure' },
  { id: 'corporate-finance', label: 'Corporate finance & valuation', group: 'Finance', level: 'Resume-listed', evidence: 'Keppel Ltd report using DCF and sum-of-the-parts valuation' },
  { id: 'market-risk', label: 'Market research & risk assessment', group: 'Finance', level: 'Resume-listed', evidence: 'Peer, scenario, and sensitivity analysis in equity research' },
  { id: 'finance-economics', label: 'Finance & economics', group: 'Finance', level: 'Developing', evidence: 'BBA studies and related coursework' },
  { id: 'quant-analysis', label: 'Quantitative & data analysis', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Science background and business analysis' },
  { id: 'mathematics', label: 'Mathematics', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Science education' },
  { id: 'physics', label: 'Physics', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Science education' },
  { id: 'chemistry', label: 'Chemistry', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Science education' },
  { id: 'critical-thinking', label: 'Analytical & critical thinking', group: 'Quantitative', level: 'Strong · self-described', evidence: 'Science background and business analysis' },
  { id: 'problem-solving', label: 'Problem solving & decision making', group: 'Quantitative', level: 'Resume-listed', evidence: 'Science studies, business coursework, and internships' },
  { id: 'microsoft-office', label: 'Microsoft Office', group: 'Tools', level: 'Intermediate–Advanced · self-described', evidence: 'Excel financial functions and pivot tables; Word and PowerPoint; coursework and practical applications' },
  { id: 'google-workspace', label: 'Google Workspace', group: 'Tools', level: 'Intermediate–Advanced · self-described', evidence: 'Academic productivity and collaboration' },
  { id: 'python', label: 'Python · data & financial scripting', group: 'Technology', level: 'Beginner–Intermediate · self-described', evidence: 'Programming knowledge; listed as a resume skill' },
  { id: 'prompt-engineering', label: 'AI prompt engineering', group: 'Technology', level: 'Intermediate · self-described', evidence: 'Practical AI-assisted workflows' },
  { id: 'vibe-coding', label: 'AI-assisted building', group: 'Technology', level: 'Intermediate · self-described', evidence: 'Vibe coding for website and application development' },
  { id: 'english', label: 'English', group: 'Communication', level: 'Advanced · self-described', evidence: 'Resume lists English; academic communication and proficiency noted by Tanush' },
  { id: 'communication', label: 'Business communication & speaking', group: 'Communication', level: 'Resume-listed', evidence: 'Coursework, executive presentations, and debate club membership' },
  { id: 'collaboration', label: 'Stakeholder collaboration', group: 'Leadership', level: 'Resume-listed', evidence: 'Internship teamwork, event operations, and coursework' },
  { id: 'leadership', label: 'Leadership & team coordination', group: 'Leadership', level: 'Resume-listed', evidence: 'Management coursework and Chairman’s Club membership' },
  { id: 'adaptability', label: 'Adaptability & motivated attitude', group: 'Leadership', level: 'Resume-listed', evidence: 'Listed in resume key skills' },
];

export const skillGroups = [
  { name: 'Finance & research', ids: ['financial-analysis', 'corporate-finance', 'market-risk', 'finance-economics'] },
  { name: 'Quantitative foundations', ids: ['quant-analysis', 'mathematics', 'physics', 'chemistry', 'critical-thinking', 'problem-solving'] },
  { name: 'Tools & technology', ids: ['microsoft-office', 'google-workspace', 'python', 'prompt-engineering', 'vibe-coding'] },
  { name: 'Communication & leadership', ids: ['english', 'communication', 'collaboration', 'leadership', 'adaptability'] },
];

export const achievements = [
  { title: 'SOF International Mathematics Olympiad', years: '2022 · 2023', detail: '2022: International 84, Zonal 51, School 2. 2023: International 690, Zonal 77.' },
  { title: 'SOF National Science Olympiad', years: '2022 · 2023', detail: '2022: National 96, Zonal 74, School 3. 2023: International 191, Zonal 10.' },
  { title: 'SOF International English Olympiad', years: '2022', detail: 'International 89, Zonal 47, School 16.' },
  { title: 'SOF International Social Studies Olympiad', years: '2023', detail: 'International 844, Zonal 178, School 6.' },
];

export const activities = [
  { title: 'Chairman’s Club', detail: 'Consecutive membership in Sai International School’s academic society from Class V through Class XII.' },
  { title: 'Ignited Minds', detail: 'Active member of the school’s official debate club.' },
  { title: 'Event operations & volunteering', detail: 'Helped organize and execute school events including Unwind and SAITED.' },
];

export const scholastics = [
  ['Class X', 'Pass'],
  ['Class XII', 'Pass'],
  ['SAT', 'Pass'],
  ['JEE', 'Pass'],
];

export const interests = [
  { title: 'History', detail: 'A self-described history nerd, interested in the forces and decisions that shape societies.' },
  { title: 'Naval architecture & ships', detail: 'A personal interest in how vessels are designed, built, and used.' },
  { title: 'Science fiction universes', detail: 'Dune, Star Wars, and Warhammer 40,000 are favorite worlds.' },
];
