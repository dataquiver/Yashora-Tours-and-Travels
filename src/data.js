// Photos: Pexels (free to use, no attribution required). Swap ids to change a picture.
export const px = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

// Where enquiry forms are sent. Leave empty to keep leads in the browser (demo mode).
// Paste a Formspree / Google Apps Script / CRM webhook URL here to receive real leads.
export const LEAD_ENDPOINT = ''

export const CONTACT = { phone: '+91 00000 00000', email: 'hello@yashora.example' }

export const HERO = { id: 32464426, alt: 'Manali town below snow peaks at sunset' }

export const DESTINATIONS = [
  { name: 'Bali', region: 'Indonesia', id: 1850547, alt: 'Ulun Danu Beratan temple on Lake Bratan, Bali', nights: '5N / 6D', from: 54999, tag: 'International' },
  { name: 'Manali', region: 'Himachal Pradesh', id: 28206557, alt: 'Manali valley with prayer flags and snow peaks', nights: '4N / 5D', from: 18499, tag: 'Mountains' },
  { name: 'Andaman', region: 'Jolly Buoy Island', id: 37949154, alt: 'Aerial view of Jolly Buoy Island, Andaman', nights: '5N / 6D', from: 32999, tag: 'Islands' },
  { name: 'Nicobar', region: 'Cinque Island', id: 37943870, alt: 'Aerial view of Cinque Island, Andaman and Nicobar', nights: '6N / 7D', from: 39999, tag: 'Islands' },
  { name: 'Sydney', region: 'Australia', id: 2193300, alt: 'Sydney Opera House and Harbour Bridge at night', nights: '6N / 7D', from: 149999, tag: 'International' },
  { name: 'Great Ocean Road', region: 'Victoria, Australia', id: 20721132, alt: 'The Twelve Apostles on the Great Ocean Road', nights: '7N / 8D', from: 174999, tag: 'International' },
]

export const FLEET = [
  { name: 'Premium Sedan', eg: 'Mercedes-Benz or similar', id: 13882094, alt: 'Silver Mercedes-Benz sedan parked on a forest road', seats: 4, bags: 2, rate: 14 },
  { name: 'Toyota Fortuner', eg: 'Or similar full-size SUV', id: 32340203, alt: 'White Toyota Fortuner SUV at sunset', seats: 6, bags: 4, rate: 22 },
  { name: 'Luxury MPV', eg: 'Mercedes-Benz V-Class or similar', id: 17455633, alt: 'Black Mercedes-Benz V-Class with sliding door open', seats: 7, bags: 5, rate: 34 },
  { name: 'Executive Traveller', eg: 'Captain seats, 12 to 17 seater', id: 39416591, alt: 'Leather captain seats inside an executive van', seats: 12, bags: 10, rate: 38 },
]

export const OFFERS = [
  { cat: 'Holidays', title: 'Bali honeymoon, villa stay included', note: 'Flat ₹8,000 off on 5N packages', code: 'YASHBALI', id: 8333127 },
  { cat: 'Cabs', title: 'Outstation round trips', note: 'Driver allowance and tolls in one fare', code: 'ROADTRIP', id: 11143608 },
  { cat: 'Holidays', title: 'Andaman island hopper', note: 'Free Havelock ferry upgrade', code: 'ISLAND10', id: 37949155 },
  { cat: 'Flights', title: 'Sydney return fares', note: 'Fare lock for 48 hours on request', code: 'FLYOZ', id: 36983174 },
  { cat: 'Hotels', title: 'Mountain stays in Manali', note: 'Breakfast and late checkout', code: 'HILLSTAY', id: 32464426 },
]

// Brand-coloured wordmarks (typeset, not official logo files). f: font style key.
export const AIRLINES = [
  { n: 'IndiGo', c: '#001B94', f: 'air' },
  { n: 'Air India', c: '#DA0E29', f: 'air' },
  { n: 'Akasa Air', c: '#FF6D38', f: 'air' },
  { n: 'SpiceJet', c: '#E4002B', f: 'air' },
  { n: 'Emirates', c: '#C8102E', f: 'serif' },
  { n: 'Singapore Airlines', c: '#1D2F6F', f: 'serif', a: '#F99F1C' },
  { n: 'Qantas', c: '#E40000', f: 'air' },
  { n: 'Qatar Airways', c: '#5C0632', f: 'serif' },
]
export const HOTELS = [
  { n: 'Taj', c: '#A6812F', f: 'lux' },
  { n: 'The Oberoi', c: '#1A1A1A', f: 'lux' },
  { n: 'ITC Hotels', c: '#7A2E1D', f: 'lux' },
  { n: 'Marriott Bonvoy', c: '#1C1C1C', f: 'air', a: '#FF8D6B' },
  { n: 'Hyatt', c: '#0B5394', f: 'air' },
  { n: 'Radisson', c: '#0033A0', f: 'air' },
  { n: 'Accor', c: '#050033', f: 'lux', a: '#C9A55C' },
  { n: 'Hilton', c: '#002F61', f: 'lux' },
]
