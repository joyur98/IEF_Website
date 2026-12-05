/* ---------- Registration Google Form URL (replace with your live Google Form link) ---------- */
export const registrationFormUrl = 'https://forms.google.com/'

/* ---------- Programme details & tentative schedule (from Winter School 2027 PDF) ---------- */
export const programmeDetails = [
  ['Programme', 'International Winter School 2027'],
  ['Theme', 'Tackling Cancer Through Interdisciplinary Lenses'],
  ['Dates', 'Monday, 11 January – Friday, 15 January 2027'],
  ['Platform', 'To be decided (TBD)'],
  ['Mode', 'Online'],
  ['Time Zone', 'Nepal Standard Time (NPT, UTC+05:45) · Mexico Central Standard Time (CST, UTC−06:00)'],
  ['Daily Session Window', '18:45 – 21:45 NPT = 07:00 – 10:00 CST (same calendar date in Nepal and Mexico)'],
  ['Organised By', 'Interdisciplinary Exchange Forum (IEF)'],
  ['In Collaboration With', 'Laboratory of Systems for Diagnosis and Treatment of Cancer (LSDTC), Instituto Politécnico Nacional, Mexico'],
]

export const scheduleNote =
  'Sessions, timings and leads are subject to change as the schedule and availability of facilitators are finalised. Mexico is 11 h 45 min behind Nepal.'

export const winterSchoolSchedule = [
  {
    day: 'DAY 1',
    date: 'Monday, 11 January 2027',
    rows: [
      { npt: '18:45 – 19:00', cst: '07:00 – 07:15', session: 'Welcome Remarks', lead: 'Organising Team' },
      { npt: '19:00 – 19:30', cst: '07:15 – 07:45', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '19:30 – 19:45', cst: '07:45 – 08:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '19:45 – 20:45', cst: '08:00 – 09:00', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '20:45 – 21:00', cst: '09:00 – 09:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '21:00 – 21:45', cst: '09:15 – 10:00', session: 'Session 2: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
    ],
  },
  {
    day: 'DAY 2',
    date: 'Tuesday, 12 January 2027',
    rows: [
      { npt: '18:45 – 19:15', cst: '07:00 – 07:30', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '19:15 – 19:30', cst: '07:30 – 07:45', session: 'Short Break', lead: '', isBreak: true },
      { npt: '19:30 – 20:30', cst: '07:45 – 08:45', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '20:30 – 20:45', cst: '08:45 – 09:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '20:45 – 21:45', cst: '09:00 – 10:00', session: 'Session 2: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
    ],
  },
  {
    day: 'DAY 3',
    date: 'Wednesday, 13 January 2027',
    rows: [
      { npt: '18:45 – 19:15', cst: '07:00 – 07:30', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '19:15 – 19:30', cst: '07:30 – 07:45', session: 'Short Break', lead: '', isBreak: true },
      { npt: '19:30 – 20:30', cst: '07:45 – 08:45', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '20:30 – 20:45', cst: '08:45 – 09:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '20:45 – 21:45', cst: '09:00 – 10:00', session: 'Session 2: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
    ],
  },
  {
    day: 'DAY 4',
    date: 'Thursday, 14 January 2027',
    rows: [
      { npt: '18:45 – 19:15', cst: '07:00 – 07:30', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '19:15 – 19:30', cst: '07:30 – 07:45', session: 'Short Break', lead: '', isBreak: true },
      { npt: '19:30 – 20:30', cst: '07:45 – 08:45', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '20:30 – 20:45', cst: '08:45 – 09:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '20:45 – 21:45', cst: '09:00 – 10:00', session: 'Session 2: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
    ],
  },
  {
    day: 'DAY 5',
    date: 'Friday, 15 January 2027',
    rows: [
      { npt: '18:45 – 19:15', cst: '07:00 – 07:30', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '19:15 – 19:30', cst: '07:30 – 07:45', session: 'Short Break', lead: '', isBreak: true },
      { npt: '19:30 – 20:30', cst: '07:45 – 08:45', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '20:30 – 20:45', cst: '08:45 – 09:00', session: 'Participants’ Presentations', lead: 'IEF Executive Board' },
      { npt: '20:45 – 21:45', cst: '09:00 – 10:00', session: 'Closing Ceremony', lead: 'Organising Team' },
    ],
  },
]

export const events = [
  { title: 'Institutional MoUs and Course Development', start: '2026-11-01', end: '2026-12-31', label: 'Nov–Dec 2026', text: 'Institutional agreements and development of the interdisciplinary cancer research course.' },
  { title: 'International Winter School 2027', start: '2027-01-11', end: '2027-01-15', label: '11–15 Jan 2027', text: 'Theme: Tackling Cancer Through Interdisciplinary Lenses. Five-day online programme with IPN-LSDTC, Mexico.' },
  { title: 'Interdisciplinary Team Research', start: '2027-02-01', end: '2027-05-31', label: 'Feb–May 2027', text: 'Participants conduct interdisciplinary cancer research in seven or more teams, applying winter school methods.' },
  { title: 'Compendium and Documentary Production', start: '2027-06-01', end: '2027-07-31', label: 'Jun–Jul 2027', text: 'Publication of a compendium of research outcomes, followed by a documentary on the findings.' },
  { title: 'National Policy Dialogue', start: '2027-08-01', end: '2027-08-31', label: 'Aug 2027', text: 'Dialogue with the National Planning Commission, Members of Parliament and Ministers; release of the compendium and documentary.' },
]

export const schools = [
  'School of Engineering (SoE)',
  'School of Law (SoL)',
  'School of Management (SoM)',
  'School of Science (SoS)',
  'School of Arts (SoA)',
  'School of Education (SoEd)',
  'School of Medical Sciences (SMS)',
  'External / Partner Institution',
]

export const initialsOf = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
