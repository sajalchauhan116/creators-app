export const AVATARS = {
  priya: '/avatars/priya.jpg',
  rohan: '/avatars/rohan.jpg',
  kabir: '/avatars/kabir.jpg',
  ananya: '/avatars/ananya.jpg',
  meera: '/avatars/meera.jpg',
  maya: '/avatars/maya.jpg',
}

export const DEFAULT_REQUESTS = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    handle: '@priya.wellness',
    meta: 'First-time booking',
    type: 'Video',
    typeIcon: 'video',
    duration: 30,
    avatar: AVATARS.priya,
    price: 1500,
    day: 'Thu, Oct 8',
    time: '4:00 – 4:30 PM',
    timeLong: 'Thu, Oct 8 · 4:00 PM',
    respondIn: '22h',
    note: '1 other request for this time · the first one you accept gets the slot',
    message: '“Excited to chat about my wellness routine — first time booking”',
    fullMessage:
      '“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”',
    fanSince: 'Fan since Aug 2026',
    audience: 'fans',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    handle: '@rohan.lifts',
    meta: 'Booked 2 calls before',
    type: 'Voice',
    typeIcon: 'phone',
    duration: 15,
    avatar: AVATARS.rohan,
    price: 800,
    day: 'Fri, Oct 9',
    time: '11:00 – 11:15 AM',
    timeLong: 'Fri, Oct 9 · 11:00 AM',
    respondIn: '40h',
    note: '',
    message: '“Quick fitness Q&A, following up on your last reel.”',
    fullMessage: '“Quick fitness Q&A, following up on your last reel.”',
    fanSince: 'Fan since Mar 2026',
    audience: 'fans',
  },
]

export const BRAND_REQUESTS = [
  {
    id: 'zomato',
    name: 'Zomato',
    handle: '@zomato',
    meta: 'Brand collab · First-time',
    type: 'Video',
    typeIcon: 'video',
    duration: 30,
    avatar: null,
    initials: 'Z',
    price: 5000,
    day: 'Mon, Oct 12',
    time: '2:00 – 2:30 PM',
    timeLong: 'Mon, Oct 12 · 2:00 PM',
    respondIn: '46h',
    note: '',
    message: '“Would love to discuss a 3-video recipe collab for the festive season.”',
    fullMessage: '“Would love to discuss a 3-video recipe collab for the festive season.”',
    fanSince: 'Brand partner',
    audience: 'brands',
  },
]

export const DEFAULT_UPCOMING = [
  {
    id: 'kabir',
    name: 'Kabir Singh',
    initials: 'K',
    avatar: AVATARS.kabir,
    dateTop: 'TODAY',
    dateNum: '5',
    time: '4:00 – 4:30 PM',
    type: 'Video',
    typeIcon: 'video',
    duration: 30,
    price: 1500,
    startsLabel: 'Starts in 2h 15m',
  },
  {
    id: 'ananya',
    name: 'Ananya Rao',
    initials: 'A',
    avatar: AVATARS.ananya,
    dateTop: 'WED',
    dateNum: '7',
    time: '6:00 – 6:15 PM',
    type: 'Voice',
    typeIcon: 'phone',
    duration: 15,
    price: 800,
    startsLabel: '',
  },
  {
    id: 'meera',
    name: 'Meera Iyer',
    initials: 'M',
    avatar: AVATARS.meera,
    dateTop: 'SAT',
    dateNum: '10',
    time: '12:00 – 12:30 PM',
    type: 'Video',
    typeIcon: 'video',
    duration: 30,
    price: 1500,
    startsLabel: '',
  },
]

export const DEFAULT_AVAILABILITY = {
  timezone: 'Asia/Kolkata (IST)',
  days: {
    Monday: [
      { start: '10:00 AM', end: '1:00 PM' },
      { start: '3:00 PM', end: '6:00 PM' },
    ],
    Tuesday: [
      { start: '10:00 AM', end: '1:00 PM' },
      { start: '2:00 PM', end: '6:00 PM' },
    ],
    Wednesday: [{ start: '10:00 AM', end: '6:00 PM' }],
    Thursday: [
      { start: '11:00 AM', end: '1:00 PM' },
      { start: '2:00 PM', end: '6:00 PM' },
    ],
    Friday: [{ start: '10:00 AM', end: '4:00 PM' }],
    Saturday: [{ start: '11:00 AM', end: '2:00 PM' }],
    Sunday: [],
  },
  unavailable: [
    { id: 'trip', label: 'Travelling', badgeTop: 'OCT', badgeRange: '15–18' },
  ],
  rules: {
    breakBetween: '15 min',
    notice: '24 hours',
    bookUpTo: '30 days ahead',
  },
  prices: {
    video30: {
      label: 'Video call',
      duration: '30 min',
      desc: 'Best for coaching, consultations and fan Q&As.',
      price: 1500,
    },
    voice15: {
      label: 'Voice call',
      duration: '15 min',
      desc: 'Quick check-ins and follow-ups.',
      price: 800,
    },
    video60: {
      label: 'Video call',
      duration: '60 min',
      desc: 'Deep-dive sessions or brand collaborations.',
      price: 2500,
    },
  },
}

export const DAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

export const TIME_OPTIONS = [
  '6:00 AM', '6:30 AM', '7:00 AM', '7:30 AM', '8:00 AM', '8:30 AM',
  '9:00 AM', '9:30 AM', '9:45 AM', '10:00 AM', '10:30 AM', '11:00 AM',
  '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
  '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM',
  '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM',
  '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM',
]

export const CALENDAR_2026_OCT = [
  // week rows starting Monday (Mon..Sun)
  [28, 29, 30, 1, 2, 3, 4],
  [5, 6, 7, 8, 9, 10, 11],
  [12, 13, 14, 15, 16, 17, 18],
  [19, 20, 21, 22, 23, 24, 25],
  [26, 27, 28, 29, 30, 31, 1],
]
