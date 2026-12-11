import oscarPhoto from './assets/oscar_eduardo.jpeg'
import yazminPhoto from './assets/yazmin_mariela.jpeg'
import mariaPhoto from './assets/maria_del.jpeg'
import indiraPhoto from './assets/indira_torres.jpeg'
import elmerPhoto from './assets/elmer.jpeg'

/* ---------- Registration Google Form URL (replace with your live Google Form link) ---------- */
export const registrationFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdw6Tj-OJyYEx-GkyxWUeOzTFWimmkDgXxXla0NQPgWyMIjnw/viewform?usp=sharing&ouid=104607720127040270089"

/* ---------- Tentative Schedule (from Winter School 2027 PDF: NPT AM / CST PM previous day) ---------- */
export const winterSchoolSchedule = [
  {
    day: 'DAY 1',
    date: 'Monday, 11 January 2027',
    rows: [
      { npt: '07:00 – 07:15', cst: '19:15 – 19:30', session: 'Welcome Remarks', lead: 'Organising Team' },
      { npt: '07:15 – 07:45', cst: '19:30 – 20:00', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:45 – 08:00', cst: '20:00 – 20:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '08:00 – 09:00', cst: '20:15 – 21:15', session: 'Lecture: Artificial Intelligence in Oncology: Transforming Cancer Detection and Diagnosis', lead: 'Prof. Dr. Oscar Eduardo Cigarroa Mayorga' },
      { npt: '09:00 – 09:15', cst: '21:15 – 21:30', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:15 – 10:15', cst: '21:30 – 22:30', session: 'Workshop: Exploring Artificial Intelligence through Medical Image Analysis', lead: 'Prof. Dr. Oscar Eduardo Cigarroa Mayorga' },
      { npt: '18:30 – 20:30', cst: '—', session: 'Bonfire Night (in person)', lead: 'Organising Team', isEvent: true },
    ],
  },
  {
    day: 'DAY 2',
    date: 'Tuesday, 12 January 2027',
    rows: [
      { npt: '07:00 – 07:30', cst: '19:15 – 19:45', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:30 – 07:45', cst: '19:45 – 20:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Lecture: Functional Nanomaterials for Next-Generation Cancer Diagnostics', lead: 'Prof. Dr. Yazmín Mariela Hernández Rodríguez' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 10:00', cst: '21:15 – 22:15', session: 'Workshop: Designing Nanobiosensors for Early Cancer Detection', lead: 'Prof. Dr. Yazmín Mariela Hernández Rodríguez' },
      { npt: '14:00 – 17:00', cst: '—', session: 'Heritage Visit (in person)', lead: 'Organising Team', isEvent: true },
    ],
  },
  {
    day: 'DAY 3',
    date: 'Wednesday, 13 January 2027',
    rows: [
      { npt: '07:00 – 07:30', cst: '19:15 – 19:45', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:30 – 07:45', cst: '19:45 – 20:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Lecture: Decoding Cancer: Molecular Mechanisms, Biomarkers and Precision Medicine', lead: 'Prof. Dr. María del Rosario Munguía Fuentes' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 10:00', cst: '21:15 – 22:15', session: 'Workshop: From Molecular Biomarkers to Clinical Applications', lead: 'Prof. Dr. María del Rosario Munguía Fuentes' },
      { npt: '11:00 – 15:00', cst: '—', session: 'Hike (in person)', lead: 'Organising Team', isEvent: true },
    ],
  },
  {
    day: 'DAY 4',
    date: 'Thursday, 14 January 2027',
    rows: [
      { npt: '07:00 – 07:30', cst: '19:15 – 19:45', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:30 – 07:45', cst: '19:45 – 20:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Lecture: Nanomedicine in Oncology: Emerging Therapeutic Strategies', lead: 'Dr. Elmer Joel Millán Casarrubias' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 10:00', cst: '21:15 – 22:15', session: 'Workshop: Designing Nanocarriers for Targeted and Controlled Drug Delivery', lead: 'Dr. Elmer Joel Millán Casarrubias' },
      { npt: '19:00 – 21:00', cst: '—', session: 'Acoustic Night (in person)', lead: 'Organising Team', isEvent: true },
    ],
  },
  {
    day: 'DAY 5',
    date: 'Friday, 15 January 2027',
    rows: [
      { npt: '07:00 – 07:30', cst: '19:15 – 19:45', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:30 – 07:45', cst: '19:45 – 20:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Integrated Session: Sustainable Oncology: Mexican Environmental Regulations, Waste Management and Emerging Technologies for Pollution Control', lead: 'Prof. Dr. Indira Torres Sandoval' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Participants’ Presentations', lead: 'IEF Executive Board' },
      { npt: '09:00 – 10:00', cst: '21:15 – 22:15', session: 'Closing Ceremony', lead: 'Organising Team' },
    ],
  },
]

/* ---------- Institutes (logos live in /public/, add the files named below) ---------- */
export const institutes = {
  ipn: {
    short: 'IPN',
    name: 'Laboratory of Systems for Diagnosis and Treatment of Cancer (LSDTC)',
    sub: 'Instituto Politécnico Nacional, Mexico',
    url: 'https://www.ipn.mx/',
    logo: '/ipn.png',
  },
  ewb: {
    short: 'EWB',
    name: 'Engineers Without Borders UK',
    sub: 'Academic Partner',
    url: 'https://www.ewb-uk.org/',
    logo: '/ewb.png',
  },
  unesco: {
    short: 'KU',
    name: 'UNESCO Chair in Teacher Education',
    sub: 'School of Education, Kathmandu University',
    url: 'https://soed.ku.edu.np/unesco-chair',
    logo: '/unesco-chair.png',
  },
}

/* ---------- LSDTC instructors (photo: null -> initials avatar) ---------- */
export const instructors = {
  oscar: { surname: 'Cigarroa', name: 'Prof. Dr. Oscar Eduardo Cigarroa Mayorga', photo: oscarPhoto, pos: '50% 30%', day: 1 },
  yazmin: { surname: 'Hernández', name: 'Prof. Dr. Yazmín Mariela Hernández Rodríguez', photo: yazminPhoto, pos: '50% 40%', day: 2 },
  maria: { surname: 'Munguía', name: 'Prof. Dr. María del Rosario Munguía Fuentes', photo: mariaPhoto, pos: '50% 35%', day: 3 },
  elmer: { surname: 'Millán', name: 'Dr. Elmer Joel Millán Casarrubias', photo: elmerPhoto, pos: '50% 50%', day: 4 },
  indira: { surname: 'Torres', name: 'Prof. Dr. Indira Torres Sandoval', photo: indiraPhoto, pos: '50% 35%', day: 5 },
}

/* ---------- Detailed Academic Programme (from the Academic Programme Proposal) ---------- */
export const programme = [
  {
    id: 'day-1', day: 'Day 1', date: 'Monday, 11 January 2027',
    theme: 'Artificial Intelligence and Medical Imaging in Oncology',
    lead: 'oscar', assistant: 'Yeschúa López de la Rosa',
    sessions: [
      {
        label: 'Session 1', kind: 'Academic Lecture',
        title: 'Artificial Intelligence in Oncology: Transforming Cancer Detection and Diagnosis',
        mexico: '20:15 – 21:15', nepal: '08:00 – 09:00', minutes: 60,
        objective: 'Introduce AI fundamentals and their application to medical image processing for computer-assisted cancer detection and diagnosis.',
        contentTitle: 'Lecture content',
        content: [
          'Introduction to AI in healthcare',
          'Machine learning and deep learning fundamentals',
          'Medical image processing and analysis',
          'Convolutional neural networks in oncology',
          'Medical datasets, labeling and data quality',
          'AI for breast cancer detection',
          'Performance, explainability, bias and limitations',
          'Case study: IxChel-I.A. — Research and Development of an AI-Based Computer-Assisted Breast Cancer Diagnostic Platform',
        ],
      },
      {
        label: 'Session 2', kind: 'Interactive Workshop',
        title: 'Exploring Artificial Intelligence through Medical Image Analysis',
        mexico: '21:30 – 22:30', nepal: '09:15 – 10:15', minutes: 60,
        objective: 'Evaluate an AI-based medical image classification system.',
        contentTitle: 'Content and activities',
        content: [
          'Identify image processing stages',
          'Explore a preselected imaging dataset',
          'Observe a classifier demonstration',
          'Interpret confusion matrices',
          'Compare sensitivity, specificity and false negatives',
          'Discuss limitations in clinical contexts',
        ],
        approach: 'Guided demonstration with public images, simulated data or duly authorized anonymized information; no advanced programming required.',
        outcome: 'Medical image classifier performance assessment worksheet.',
      },
    ],
  },
  {
    id: 'day-2', day: 'Day 2', date: 'Tuesday, 12 January 2027',
    theme: 'Functional Nanomaterials and Cancer Diagnostics',
    lead: 'yazmin', assistant: 'Carlos Ricardo Martínez Álvarez',
    sessions: [
      {
        label: 'Session 1', kind: 'Academic Lecture',
        title: 'Functional Nanomaterials for Next-Generation Cancer Diagnostics',
        mexico: '20:00 – 21:00', nepal: '07:45 – 08:45', minutes: 60,
        objective: 'Understand how nanomaterial structure, composition and physicochemical properties enable innovative cancer diagnostic technologies.',
        contentTitle: 'Lecture content',
        content: [
          'Nanoscience and nanotechnology in oncology',
          'Biomedical nanomaterial classification',
          'Metallic and semiconductor nanomaterials: optical, electrical and surface properties',
          'Synthesis, structure, morphology and functional properties',
          'Surface functionalization and molecular recognition',
          'Optical, fluorescence-based and electrochemical detection',
          'Biosensors and cancer diagnostic platforms',
          'Sensitivity, selectivity and detection limits',
          'Emerging nanodiagnostic technologies',
        ],
      },
      {
        label: 'Session 2', kind: 'Interactive Workshop',
        title: 'Designing Nanobiosensors for Early Cancer Detection',
        mexico: '21:15 – 22:15', nepal: '09:00 – 10:00', minutes: 60,
        objective: 'Apply nanotechnology and molecular recognition principles to the conceptual design of a cancer biomarker sensor.',
        contentTitle: 'Content and activities',
        content: [
          'Identify a diagnostic need',
          'Select a biomarker from an educational case',
          'Select and justify a nanomaterial',
          'Choose a molecular recognition element',
          'Choose optical or electrochemical transduction',
          'Draw a functional sensor diagram',
          'Interpret a simulated calibration curve',
          'Identify limitations and interferences',
        ],
        approach: 'Problem-based learning and conceptual device design integrating materials science, chemistry, biology and engineering.',
        outcome: 'Conceptual nanobiosensor proposal and functional diagram.',
      },
    ],
  },
  {
    id: 'day-3', day: 'Day 3', date: 'Wednesday, 13 January 2027',
    theme: 'Molecular Biology, Biomarkers and Precision Medicine',
    lead: 'maria', assistant: 'Natalia Escarpulli Ochoa',
    sessions: [
      {
        label: 'Session 1', kind: 'Academic Lecture',
        title: 'Decoding Cancer: Molecular Mechanisms, Biomarkers and Precision Medicine',
        mexico: '20:00 – 21:00', nepal: '07:45 – 08:45', minutes: 60,
        objective: 'Understand cancer molecular mechanisms and the role of biomarkers in detection, characterization and therapeutic selection.',
        contentTitle: 'Lecture content',
        content: [
          'Cellular and molecular cancer biology',
          'Hallmarks of cancer',
          'Genetic and epigenetic alterations',
          'Tumor microenvironment and heterogeneity',
          'Protein, DNA and RNA biomarkers',
          'Diagnostic, prognostic and predictive biomarkers',
          'Liquid biopsy and molecular detection',
          'Precision medicine applications',
          'Limitations and clinical implementation challenges',
        ],
      },
      {
        label: 'Session 2', kind: 'Interactive Workshop',
        title: 'From Molecular Biomarkers to Clinical Applications',
        mexico: '21:15 – 22:15', nepal: '09:00 – 10:00', minutes: 60,
        objective: 'Identify, select and interpret cancer biomarkers in educational cases according to biological function and clinical utility.',
        contentTitle: 'Content and activities',
        content: [
          'Analyze cases involving different cancer types',
          'Identify associated biomarkers',
          'Classify biomarkers by clinical utility',
          'Select sample types and detection methods',
          'Interpret simulated molecular results',
          'Distinguish analytical validity, clinical validity and clinical utility',
          'Discuss limitations and complementary diagnostic tools',
        ],
        approach: 'Case-based learning linking molecular information to diagnostic and therapeutic applications without replacing specialized medical assessment.',
        outcome: 'Comparative biomarker worksheet with justification of selection.',
      },
    ],
  },
  {
    id: 'day-4', day: 'Day 4', date: 'Thursday, 14 January 2027',
    theme: 'Nanomedicine and Emerging Therapeutic Strategies',
    lead: 'elmer', assistant: 'Josué Said Zerqueda Gordillo',
    sessions: [
      {
        label: 'Session 1', kind: 'Academic Lecture',
        title: 'Nanomedicine in Oncology: Emerging Therapeutic Strategies',
        mexico: '20:00 – 21:00', nepal: '07:45 – 08:45', minutes: 60,
        objective: 'Analyze nanomedicine strategies for cancer treatment, emphasizing encapsulation, delivery and controlled release of therapeutic agents.',
        contentTitle: 'Lecture content',
        content: [
          'Conventional treatments and limitations',
          'Nanomedicine fundamentals',
          'Lipid-based, polymeric and inorganic nanocarriers',
          'Passive and active tumor targeting',
          'Encapsulation and controlled release',
          'Stimuli-responsive delivery systems',
          'Biocompatibility, stability and toxicity',
          'Photodynamic and photothermal therapies',
          'Theranostics',
        ],
      },
      {
        label: 'Session 2', kind: 'Interactive Workshop',
        title: 'Designing Nanocarriers for Targeted and Controlled Drug Delivery',
        mexico: '21:15 – 22:15', nepal: '09:00 – 10:00', minutes: 60,
        objective: 'Apply nanomedicine principles to conceptual design and preliminary evaluation of controlled antitumor agent delivery.',
        contentTitle: 'Content and activities',
        content: [
          'Identify a treatment challenge',
          'Select a therapeutic agent from an educational case',
          'Compare nanocarriers',
          'Select targeting and release strategies',
          'Interpret encapsulation efficiency data',
          'Compare simulated release profiles',
          'Identify stability, safety and biocompatibility criteria',
          'Develop a conceptual proposal',
        ],
        approach: 'Solution design and comparative analysis of simulated data, justifying components, advantages and limitations.',
        outcome: 'Conceptual nanocarrier proposal with scientific justification and preliminary release profile analysis.',
      },
    ],
  },
  {
    id: 'day-5', day: 'Day 5', date: 'Friday, 15 January 2027',
    theme: 'Environmental Health, Regulations and Sustainable Oncology',
    lead: 'indira', assistant: 'Seyzu Guadalupe Juárez Galindo',
    sessions: [
      {
        label: 'Session 1', kind: 'Integrated Lecture & Workshop',
        title: 'Sustainable Oncology: Mexican Environmental Regulations, Waste Management and Emerging Technologies for Pollution Control',
        mexico: '20:00 – 21:00', nepal: '07:45 – 08:45', minutes: 60,
        objective: 'Analyze environmental health and cancer, pollutant exposure, the environmental impact of oncology activities, Mexican waste regulations and nanomaterial-based remediation.',
        contentTitle: 'Lecture content',
        content: [
          'Environmental health and cancer prevention',
          'Pollutants and carcinogenic exposure',
          'Environmental impact of oncology research and healthcare',
          'Chemical, infectious and cytotoxic waste',
          'Emerging pharmaceutical pollutants',
          'Mexican hazardous waste classification and management',
          'Mexican wastewater discharge regulations',
          'Nanomaterials and advanced oxidation processes',
          'Photocatalysis for pharmaceutical pollutant degradation',
        ],
        references: [
          'LGPGIR — general framework for waste prevention and management.',
          'NOM-052-SEMARNAT-2005 — hazardous waste identification and classification.',
          'NOM-087-SEMARNAT-SSA1-2002 — infectious biological hazardous waste.',
          'NOM-001-SEMARNAT-2021 — wastewater discharges into nationally owned receiving bodies.',
        ],
        practical: {
          title: 'Integrated practical activity: Environmental Challenges in Oncology — Waste Management and Pollution Mitigation',
          note: 'Held within the 60-minute integrated session.',
          objective: 'Identify environmental challenges and propose waste management and remediation strategies using regulatory and technological considerations.',
          activities: [
            'Analyze a hypothetical oncology hospital',
            'Identify waste and pollutants',
            'Classify waste and identify applicable regulations',
            'Identify pharmaceutical pollutants in wastewater',
            'Select a conceptual remediation technology',
            'Discuss degradation efficiency, residual toxicity and sustainability',
          ],
        },
        approach: 'Case-based environmental problem-solving integrating chemistry, materials science, environmental engineering, public health and Mexican regulations.',
        outcome: 'Simplified matrix of waste types, applicable regulations and mitigation alternatives.',
        breakdown: [
          ['Environmental health and cancer', 10],
          ['Waste management and Mexican regulations', 15],
          ['Nanomaterials for remediation', 15],
          ['Practical activity', 15],
          ['Conclusions', 5],
        ],
      },
    ],
  },
]

export const programmeInfo = [
  ['Teaching methodology', 'Active interdisciplinary learning combines lectures, guided demonstrations, case studies, experimental data interpretation and conceptual design. Each instructor is supported by a teaching assistant. Online workshops use accessible digital tools, public or simulated datasets and worksheets, without specialized experimental infrastructure.'],
  ['Target audience', 'Undergraduate and postgraduate students, early-career researchers and professionals interested in cancer research, biomedical engineering, nanotechnology, artificial intelligence, molecular biology and environmental sciences.'],
  ['Teaching language', 'English.'],
  ['Learning resources', 'Educational materials, selected scientific references, guided worksheets, case studies and public or simulated datasets to support the interactive learning activities.'],
]
