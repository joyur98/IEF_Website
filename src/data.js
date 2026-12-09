/* ---------- Registration Google Form URL (replace with your live Google Form link) ---------- */
export const registrationFormUrl = 'https://forms.google.com/'

/* ---------- Tentative Schedule (from Winter School 2027 PDF: NPT AM / CST PM previous day) ---------- */
export const winterSchoolSchedule = [
  {
    day: 'DAY 1',
    date: 'Monday, 11 January 2027',
    rows: [
      { npt: '07:00 – 07:15', cst: '19:15 – 19:30', session: 'Welcome Remarks', lead: 'Organising Team' },
      { npt: '07:15 – 07:45', cst: '19:30 – 20:00', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:45 – 08:00', cst: '20:00 – 20:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '08:00 – 09:00', cst: '20:15 – 21:15', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '09:00 – 09:15', cst: '21:15 – 21:30', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:15 – 10:15', cst: '21:30 – 22:30', session: 'Session 2: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '18:30 – 20:30', cst: '—', session: 'Bonfire Night (in person)', lead: 'Organising Team', isEvent: true },
    ],
  },
  {
    day: 'DAY 2',
    date: 'Tuesday, 12 January 2027',
    rows: [
      { npt: '07:00 – 07:30', cst: '19:15 – 19:45', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:30 – 07:45', cst: '19:45 – 20:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 10:00', cst: '21:15 – 22:15', session: 'Session 2: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '14:00 – 17:00', cst: '—', session: 'Heritage Visit (in person)', lead: 'Organising Team', isEvent: true },
    ],
  },
  {
    day: 'DAY 3',
    date: 'Wednesday, 13 January 2027',
    rows: [
      { npt: '07:00 – 07:30', cst: '19:15 – 19:45', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:30 – 07:45', cst: '19:45 – 20:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 10:00', cst: '21:15 – 22:15', session: 'Session 2: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '11:00 – 15:00', cst: '—', session: 'Hike (in person)', lead: 'Organising Team', isEvent: true },
    ],
  },
  {
    day: 'DAY 4',
    date: 'Thursday, 14 January 2027',
    rows: [
      { npt: '07:00 – 07:30', cst: '19:15 – 19:45', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:30 – 07:45', cst: '19:45 – 20:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Short Break', lead: '', isBreak: true },
      { npt: '09:00 – 10:00', cst: '21:15 – 22:15', session: 'Session 2: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '19:00 – 21:00', cst: '—', session: 'Acoustic Night (in person)', lead: 'Organising Team', isEvent: true },
    ],
  },
  {
    day: 'DAY 5',
    date: 'Friday, 15 January 2027',
    rows: [
      { npt: '07:00 – 07:30', cst: '19:15 – 19:45', session: 'Keynote Speech', lead: 'TBD' },
      { npt: '07:30 – 07:45', cst: '19:45 – 20:00', session: 'Short Break', lead: '', isBreak: true },
      { npt: '07:45 – 08:45', cst: '20:00 – 21:00', session: 'Session 1: [Session title]', lead: '[Speaker - LSDTC, IPN]' },
      { npt: '08:45 – 09:00', cst: '21:00 – 21:15', session: 'Participants’ Presentations', lead: 'IEF Executive Board' },
      { npt: '09:00 – 10:00', cst: '21:15 – 22:15', session: 'Closing Ceremony', lead: 'Organising Team' },
    ],
  },
]

/* ---------- Institutes (logos live in /public/logos/, add the files named below) ---------- */
export const institutes = {
  ipn: {
    short: 'IPN',
    name: 'Laboratory of Systems for Diagnosis and Treatment of Cancer (LSDTC)',
    sub: 'Instituto Politécnico Nacional, Mexico',
    url: 'https://www.ipn.mx/',
    logo: '/logos/ipn.png',
  },
  ewb: {
    short: 'EWB',
    name: 'Engineers Without Borders (EWB)',
    sub: 'Academic Partner',
    url: 'https://www.ewb-international.com/', // TODO: swap for the exact EWB chapter you are partnered with
    logo: '/logos/ewb.png',
  },
  unesco: {
    short: 'KU',
    name: 'UNESCO Chair in Teacher Education',
    sub: 'School of Education, Kathmandu University',
    url: 'https://soed.ku.edu.np/unesco-chair',
    logo: '/logos/unesco-chair.png',
  },
}
