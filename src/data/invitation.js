// ============================================================
//  💍 Saari details yahin se badlo — baaki website khud update ho jayegi
// ============================================================

export const invitation = {
  groom: {
    name: 'Durga Prasad Sahoo',
    shortName: 'Durga',
    relation: 'S/O',
    father: 'Mr. Karuna Kar Sahoo',
    mother: 'Mrs. Babita Sahoo',
    family: 'Sahoo Family',
    // Abhi photo nahi (engagement ke baad lagayenge): photos-backup/groom.jpg ko
    // public/images/ mein rakh kar yahan '/images/groom.jpg' likh dena
    photo: null,
    // Photo frame mein kaunsa hissa dikhe: zoom aur focus (x% y%) — face ke hisaab se set hai
    photoZoom: 1.8,
    photoFocus: '51% 38%',
  },
  bride: {
    name: 'Divya Darshini Rout',
    shortName: 'Divya',
    relation: 'D/O',
    father: 'Mr. Biswanath Rout',
    mother: 'Mrs. Sukalata Rout',
    family: 'Rout Family',
    photo: null, // baad mein: '/images/bride.jpg'
    photoZoom: 2.1,
    photoFocus: '56% 60%',
  },

  // Event ki date & time (IST). Format: YYYY-MM-DDTHH:mm:ss+05:30
  date: '2026-12-13T13:00:00+05:30',
  endDate: '2026-12-13T17:00:00+05:30',

  // ✏️ Timings apne hisaab se badal lo
  events: [
    {
      title: 'Engagement Ceremony',
      time: '1:00 PM',
      icon: 'rings',
      description:
        'Two hearts, two families, one beautiful promise. Join us as Durga & Divya begin their journey of forever.',
    },
    {
      title: 'Ring Ceremony',
      time: 'To follow',
      icon: 'ring',
      description:
        'Witness the exchange of rings, sealed with love, laughter and the blessings of our elders.',
    },
  ],

  // Venue — dono ceremonies yahin
  venue: {
    name: 'Madan Mohan Matha',
    address: 'Chauliaganj, Kataka (Cuttack), Odisha 753004',
    // Google Maps ka exact place (plus code ke saath, taaki pin bilkul sahi jagah gire)
    mapQuery: 'FW36+8Q9 Madan Mohan Matha, Chauliaganj, Kataka, Odisha 753004',
    // Exact coordinates (plus code FW36+8Q9 se) — map ka pin isi par girega
    lat: 20.453288,
    lng: 85.911984,
    // Aapka diya hua Google Maps link
    mapsLink: 'https://maps.app.goo.gl/mT6u6RkMUnMYmeRQ9',
  },

  invitationLine: 'You are cordially invited to join us in the celebration and bless the new couple',
  quote: '“Two souls with but a single thought, two hearts that beat as one.”',
  // Background gaana — "Mangal Rang" (original 0:44–4:32, ~3.8 min), crossfade loop mein lagatar bajta hai
  music: {
    src: '/music/mangal-rang.mp3',
  },

  // Prasad + Darshini
  hashtag: '#PraDarshi',
}
