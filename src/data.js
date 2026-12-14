// Amit & Shreya: two invitations, one site.
//   /bride (and /)  → Kashyap family (bride side)
//   /groom          → Sharma family (groom side)

const map = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const MONO = '/images/amit-shreya/monogram-maroon.webp'
export const MONO_SEAL = '/images/amit-shreya/monogram-beige.webp'
export const MAROON = '#7a1f2b'

export const MAPS = {
  nirmal: map('Nirmal Resort, Bareilly'),
  residence: map('Machine Domana, Thathar Road, Jammu'),
  sheesh: map('Kamla Sheesh Mahal, Nagbani, Jammu'),
}

const WEDDING_START = '2027-02-16T20:00:00+05:30'

export const BRIDE = {
  side: 'bride',
  slug: 'amit-shreya-bride',
  first: 'Shreya',
  second: 'Amit',
  pair: 'Shreya & Amit',
  rsvp: '918057007561',
  // Scratch card + countdown
  when: WEDDING_START,
  dateLong: '16 February 2027',
  dateDots: '16 · 02 · 2027',
  scratch: { month: 'February', day: '16', year: '2027', weekday: 'Tuesday', time: '8:00 PM', note: 'Evening' },
  scratchAria: 'Tuesday, 16 February 2027 at 8 PM',
  dateTitle: 'The Wedding',
  calendar: {
    title: 'Wedding — Shreya & Amit',
    end: '2027-02-16T23:30:00+05:30',
    location: 'Nirmal Resort, Bareilly',
    details: `The wedding of Shreya Kashyap & Amit Sharma. Tuesday, 16 February 2027, 8:00 PM. Baraat Swagat 8:30 PM. Map: ${MAPS.nirmal}`,
  },
}

export const GROOM = {
  side: 'groom',
  slug: 'amit-shreya-groom',
  first: 'Amit',
  second: 'Shreya',
  pair: 'Amit & Shreya',
  rsvp: '919697106177',
  when: WEDDING_START,
  dateLong: '16 February 2027',
  dateDots: '16 · 02 · 2027',
  scratch: { month: 'February', day: '16', year: '2027', weekday: 'Tuesday', time: '', note: 'The Wedding Day' },
  scratchAria: 'Save the date: Tuesday, 16 February 2027',
  dateTitle: 'Save the Date',
  calendar: {
    title: 'Wedding — Amit & Shreya',
    end: '2027-02-16T23:30:00+05:30',
    location: 'Nirmal Resort, Bareilly',
    details: `The wedding of Amit & Shreya. Tuesday, 16 February 2027. Sehra Bandi 6:00 PM, Departure of Barat 8:00 PM. Venue: Nirmal Resort, Bareilly. Map: ${MAPS.nirmal}`,
  },
}

export function currentSide() {
  if (typeof location === 'undefined') return BRIDE
  return /^\/groom(\/|$)/i.test(location.pathname) ? GROOM : BRIDE
}

export const SIDE = currentSide()
export const RSVP_WHATSAPP = SIDE.rsvp
