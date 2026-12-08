import img1 from './assests/img1.jpeg'
import img2 from './assests/img2.jpeg'
import img3 from './assests/img3.jpeg'
import img4 from './assests/img4.jpeg'
import img5 from './assests/img5.jpeg'
import img6 from './assests/img6.jpeg'

/* ============================================================
   WEDDING CONFIG — edit everything here, no other files needed
   ============================================================ */

// Muhurtham date & time (the live countdown targets this moment)
export const MUHURTHAM_CONFIG = {
  year: 2026,
  month: 12,
  day: 13,
  hour: 0, // 24h format — update with exact muhurtham hour
  minute: 0,
}

export const MUHURTHAM_LABEL = 'Sunday, 13th December 2026'
export const MUHURTHAM_TIME_PLACEHOLDER = '[Insert Muhurtham Time]'
export const NAKSHATRAM = 'Sravana Nakshatram'

// Reception & Dinner details (fully configurable)
export const RECEPTION_CONFIG = {
  event: 'Reception & Dinner',
  dateLabel: 'Monday, 14th December 2026',
  lunchTime: 'Lunch from 11:00 AM onwards',
  dinnerTime: 'Dinner from 7:00 PM onwards',
  venue: 'Our Residence, Chorampudi Suburb, Vadlagaruvu',
  address: 'Bantumilli Mandal, Krishna Dist.',
}

/* ------------------------------------------------------------
   IMAGE SLOTS — replace these URLs with your own photos.
   You can also drop files into public/images/ (e.g.
   /images/holding-hands.jpg) and use those paths instead.
   ------------------------------------------------------------ */
export const IMAGES = {
  holdingHands: img6,
  heroImage1: img1,
  groomPhoto: img2,
  bridePhoto: img3,
  annavaramTemple: img4,
  receptionVenue: img5,
}

export const COUPLE = {
  groom: {
    name: 'Chi. Yedukondalu',
    parents: 'Son of Sri Revu Ranga Rao & Smt. Seetha Mahalakshmi',
    place: 'Chorampudi Suburb, Vadlagaruvu, Bantumilli Mandal, Krishna Dist.',
  },
  bride: {
    name: 'Chi. La. Sou. Pavani',
    parents: 'Daughter of Sri Varasapadi Dhananjaya Rao & Smt. Chellamma',
    place: 'Vantimeraka, Koduru Mandal',
  },
}

export const TEMPLE_VENUE = {
  name: 'Sri Veera Venkata Satyanarayana Swamy Temple, Annavaram',
  mapEmbed:
    'https://www.google.com/maps?q=Sri%20Veera%20Venkata%20Satyanarayana%20Swamy%20Temple%2C%20Annavaram%2C%20Andhra%20Pradesh&output=embed',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=Sri+Veera+Venkata+Satyanarayana+Swamy+Temple,+Annavaram,+Andhra+Pradesh',
}

export const RECEPTION_DIRECTIONS =
  'https://www.google.com/maps/dir/?api=1&destination=Chorampudi,+Vadlagaruvu,+Bantumilli+Mandal,+Krishna+District,+Andhra+Pradesh'

export const CONTACTS = [
  {
    label: '96761 38729',
    tel: 'tel:+919676138729',
    whatsapp: 'https://wa.me/919676138729',
  },
  {
    label: '93818 27345',
    tel: 'tel:+919381827345',
    whatsapp: 'https://wa.me/919381827345',
  },
]

/* ------------------------------------------------------------
   WEDDING SONG — drop your Telugu marriage song file into
   public/images/ as "wedding-song.mp3" (or update src below
   to another audio URL). It plays when the invitation opens.
   ------------------------------------------------------------ */
export const MUSIC_CONFIG = {
  title: 'Telugu Marriage Song',
  src: '/images/wedding-song.mp3',
}

export const BLESSING =
  'With the blessings of Sri Veera Venkata Satyanarayana Swamy, Annavaram'
export const SACRED_TEXT = '|| Sri Rama Jayam ||'
export const COMPLIMENTS_FROM = 'Revu Family, Relatives & Friends'
