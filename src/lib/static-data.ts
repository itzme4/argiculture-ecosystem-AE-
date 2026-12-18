/**
 * ALL demo data for the Agriculture Ecosystem MVP lives here.
 * Nothing is fetched from a server. Edit this file to change what the demo shows.
 *
 * Images: put your own pictures in /public/images/... and set the `image` path below
 * (e.g. '/images/equipment/tractor-mahindra.jpg'). If a file is missing a clean icon is shown.
 */
import type { Farm, Notification, User } from '@/types'

const daysAgo = (d: number, h = 0) => new Date(Date.now() - d * 86400000 - h * 3600000).toISOString()
const dateAgo = (d: number) => daysAgo(d).slice(0, 10)

/* ------------------------------ Demo user ------------------------------ */
export const DEMO_USER: User = {
  id: 'demo-user',
  email: 'demo@agricultureecosystem.in',
  fullName: 'Ramesh Reddy',
  phone: '9876543210',
  role: 'farmer',
  district: 'Guntur',
  mandal: 'Tenali',
  village: 'Kolakaluru',
  preferredLanguage: 'en',
  onboardingCompleted: true,
  avatarUrl: null,
  isDemo: true,
}

/* -------------------------------- Farms -------------------------------- */
const base = { userId: 'demo-user', isDemo: true, createdAt: daysAgo(40), updatedAt: daysAgo(2) }

export const DEMO_FARMS: Farm[] = [
  {
    ...base, id: 'farm-1', name: 'Kolakaluru Paddy Farm', district: 'Guntur', mandal: 'Tenali', village: 'Kolakaluru',
    landSize: 6, landUnit: 'Acres', soilType: 'Black Cotton', waterSource: 'Canal', ownershipType: 'Owned',
    centerLat: 16.2437, centerLng: 80.6402,
    boundaryGeoJson: { type: 'Polygon', coordinates: [[[80.6385, 16.2425], [80.6420, 16.2425], [80.6420, 16.2450], [80.6385, 16.2450], [80.6385, 16.2425]]] },
    farmConfig3d: {
      dimensions: { width: 46, height: 0, depth: 46 }, irrigationRoutes: [],
      cropZones: [
        { id: 'f1z1', name: 'North Paddy', cropType: 'Rice', color: '#2f9a50', x: -10, z: -14, width: 11, depth: 11 },
        { id: 'f1z2', name: 'East Paddy', cropType: 'Rice', color: '#2f9a50', x: 10, z: -14, width: 10, depth: 10 },
        { id: 'f1z3', name: 'Maize Patch', cropType: 'Maize', color: '#efb62e', x: -10, z: -1, width: 9, depth: 9 },
      ],
      structures: [
        { id: 'f1s1', type: 'well', x: 14, z: 6, rotation: 0 },
        { id: 'f1s2', type: 'pump', x: 17, z: 6, rotation: 0 },
        { id: 'f1s3', type: 'tree', x: -19, z: 17, rotation: 0 },
      ],
    },
  },
  {
    ...base, id: 'farm-2', name: 'Narasaraopet Chilli & Cotton', district: 'Palnadu', mandal: 'Narasaraopet', village: 'Kesanupalli',
    landSize: 4.5, landUnit: 'Acres', soilType: 'Red Soil', waterSource: 'Borewell', ownershipType: 'Leased',
    centerLat: 16.2351, centerLng: 80.0486,
    boundaryGeoJson: { type: 'Polygon', coordinates: [[[80.0470, 16.2340], [80.0502, 16.2340], [80.0502, 16.2362], [80.0470, 16.2362], [80.0470, 16.2340]]] },
    farmConfig3d: {
      dimensions: { width: 46, height: 0, depth: 46 }, irrigationRoutes: [],
      cropZones: [
        { id: 'f2z1', name: 'Chilli Block', cropType: 'Chilli', color: '#c8283a', x: -10, z: -14, width: 11, depth: 11 },
        { id: 'f2z2', name: 'Cotton Block', cropType: 'Cotton', color: '#80cf93', x: 10, z: -14, width: 11, depth: 11 },
      ],
      structures: [
        { id: 'f2s1', type: 'pump', x: -17, z: 10, rotation: 0 },
        { id: 'f2s2', type: 'tree', x: 18, z: 14, rotation: 0 },
      ],
    },
  },
  {
    ...base, id: 'farm-3', name: 'Amaravathi Orchard & Farmhouse', district: 'Guntur', mandal: 'Amaravathi', village: 'Vaikuntapuram',
    landSize: 8, landUnit: 'Acres', soilType: 'Red Soil', waterSource: 'Drip + Borewell', ownershipType: 'Owned',
    centerLat: 16.5731, centerLng: 80.3578,
    boundaryGeoJson: { type: 'Polygon', coordinates: [[[80.3555, 16.5715], [80.3600, 16.5715], [80.3600, 16.5748], [80.3555, 16.5748], [80.3555, 16.5715]]] },
    farmConfig3d: {
      dimensions: { width: 46, height: 0, depth: 46 }, irrigationRoutes: [],
      cropZones: [
        { id: 'f3z1', name: 'Banana Grove', cropType: 'Banana', color: '#f7cb5a', x: -10, z: -14, width: 11, depth: 11 },
        { id: 'f3z2', name: 'Turmeric Plot', cropType: 'Turmeric', color: '#b9820e', x: 10, z: -14, width: 10, depth: 10 },
        { id: 'f3z3', name: 'Sugarcane Strip', cropType: 'Sugarcane', color: '#4fb56a', x: -10, z: -1, width: 9, depth: 9 },
      ],
      // The building(s) on farm 3: farmhouse, storage shed + cattle shed, plus water points and trees.
      structures: [
        { id: 'f3b1', type: 'building', x: 12, z: 8, rotation: 0 },
        { id: 'f3b2', type: 'building', x: 18, z: 14, rotation: 90 },
        { id: 'f3b3', type: 'building', x: 6, z: 16, rotation: 0 },
        { id: 'f3s1', type: 'well', x: 2, z: 8, rotation: 0 },
        { id: 'f3s2', type: 'pump', x: 4.5, z: 8, rotation: 0 },
        { id: 'f3s3', type: 'tree', x: -18, z: 14, rotation: 0 },
        { id: 'f3s4', type: 'tree', x: -14, z: 18, rotation: 0 },
        { id: 'f3s5', type: 'equipment', x: 17, z: 3, rotation: 20 },
      ],
    },
  },
]

export const DEMO_CROP_COUNT = DEMO_FARMS.reduce((n, f) => n + (f.farmConfig3d?.cropZones.length ?? 0), 0)

/* ------------------------------- Jobs ---------------------------------- */
export interface Job {
  id: string; title: string; description: string; wage_per_day: number | null
  district: string; mandal: string; phone: string; created_at: string; image?: string
}
export const JOBS: Job[] = [
  { id: 'j1', title: 'Paddy harvesting workers (20)', description: 'Need 20 workers for 5 days of paddy harvesting. Tea and lunch provided. Start 6 AM.', wage_per_day: 600, district: 'Guntur', mandal: 'Tenali', phone: '9848011001', created_at: daysAgo(0, 3) },
  { id: 'j2', title: 'Cotton picking labour', description: 'Women workers preferred for cotton picking. Piece-rate bonus above 40 kg per day.', wage_per_day: 550, district: 'Palnadu', mandal: 'Narasaraopet', phone: '9848011002', created_at: daysAgo(0, 8) },
  { id: 'j3', title: 'Tractor driver (seasonal)', description: 'Experienced tractor driver for ploughing and transport, 2 months. Licence required.', wage_per_day: 900, district: 'Krishna', mandal: 'Gudivada', phone: '9848011003', created_at: daysAgo(1) },
  { id: 'j4', title: 'Chilli drying & sorting', description: 'Sorting and drying of dry chillies at a yard. 10 workers, 15 days of work.', wage_per_day: 500, district: 'Guntur', mandal: 'Guntur Rural', phone: '9848011004', created_at: daysAgo(1, 6) },
  { id: 'j5', title: 'Drone spraying operator', description: 'Trained drone pilot needed for pesticide spraying across 120 acres. Own transport preferred.', wage_per_day: 1500, district: 'West Godavari', mandal: 'Tanuku', phone: '9848011005', created_at: daysAgo(2) },
  { id: 'j6', title: 'Banana bunch cutting & loading', description: 'Daily work at banana plantation, cutting and loading to trucks. 8 workers.', wage_per_day: 650, district: 'Anantapur', mandal: 'Tadipatri', phone: '9848011006', created_at: daysAgo(2, 10) },
  { id: 'j7', title: 'Farm manager (monthly)', description: 'Looking after 15 acres of mixed crops, labour supervision and records. Stay provided.', wage_per_day: 800, district: 'Chittoor', mandal: 'Madanapalle', phone: '9848011007', created_at: daysAgo(3) },
  { id: 'j8', title: 'Sugarcane cutting team', description: 'Team of 6 for sugarcane cutting; transport to the factory arranged by owner.', wage_per_day: 700, district: 'Anakapalli', mandal: 'Chodavaram', phone: '9848011008', created_at: daysAgo(4) },
  { id: 'j9', title: 'Turmeric boiling & polishing helpers', description: 'Helpers for turmeric boiling and polishing unit, 3 weeks.', wage_per_day: 520, district: 'Guntur', mandal: 'Duggirala', phone: '9848011009', created_at: daysAgo(5) },
]

/* ----------------------------- Equipment ------------------------------- */
export interface Equip {
  id: string; name: string; description: string; category: string; rent_per_day: number
  district: string; mandal: string; phone: string; image: string
}
export const EQUIPMENT: Equip[] = [
  { id: 'e1', name: 'Mahindra 575 DI Tractor (45 HP)', description: 'Tractor with rotavator and trailer available. Driver included on request.', category: 'Tractors', rent_per_day: 2200, district: 'Guntur', mandal: 'Tenali', phone: '9701010101', image: '/images/equipment/tractor-mahindra.jpg' },
  { id: 'e2', name: 'John Deere 5050 D Tractor', description: 'Well maintained 50 HP tractor, diesel by renter.', category: 'Tractors', rent_per_day: 2500, district: 'Krishna', mandal: 'Gudivada', phone: '9701010102', image: '/images/equipment/tractor-johndeere.jpg' },
  { id: 'e3', name: 'Paddy Combine Harvester', description: 'Crawler type combine for paddy. Rate is per day, about 8 acres/day.', category: 'Harvesters', rent_per_day: 9500, district: 'West Godavari', mandal: 'Tanuku', phone: '9701010103', image: '/images/equipment/harvester-paddy.jpg' },
  { id: 'e4', name: 'Agri Spraying Drone (10 L)', description: 'Covers about 10 acres/hour. Trained pilot and battery set included.', category: 'Drones', rent_per_day: 6000, district: 'Palnadu', mandal: 'Narasaraopet', phone: '9701010104', image: '/images/equipment/drone-sprayer.jpg' },
  { id: 'e5', name: 'Power Tiller (13 HP)', description: 'Ideal for small plots and orchards. Light and easy to operate.', category: 'Tillers', rent_per_day: 1100, district: 'Chittoor', mandal: 'Madanapalle', phone: '9701010105', image: '/images/equipment/power-tiller.jpg' },
  { id: 'e6', name: 'Battery Knapsack Sprayer (16 L)', description: 'Rechargeable sprayer, two batteries, nozzles for pesticide and weedicide.', category: 'Sprayers', rent_per_day: 250, district: 'Guntur', mandal: 'Guntur Rural', phone: '9701010106', image: '/images/equipment/sprayer-knapsack.jpg' },
  { id: 'e7', name: 'Tractor-mounted Boom Sprayer', description: '400 L tank, 12 m boom, for cotton and chilli.', category: 'Sprayers', rent_per_day: 1600, district: 'Prakasam', mandal: 'Ongole', phone: '9701010107', image: '/images/equipment/sprayer-boom.jpg' },
  { id: 'e8', name: 'Rotavator (6 ft)', description: 'Heavy duty rotavator, suitable for 45-60 HP tractors.', category: 'Other', rent_per_day: 900, district: 'Kurnool', mandal: 'Nandyal', phone: '9701010108', image: '/images/equipment/rotavator.jpg' },
  { id: 'e9', name: 'Mini Tractor (22 HP)', description: 'Compact tractor for orchards, banana and mango gardens.', category: 'Tractors', rent_per_day: 1500, district: 'Anantapur', mandal: 'Tadipatri', phone: '9701010109', image: '/images/equipment/tractor-mini.jpg' },
  { id: 'e10', name: 'Water Pump Set (5 HP)', description: 'Diesel pump set with 100 m pipe for lift irrigation.', category: 'Other', rent_per_day: 500, district: 'East Godavari', mandal: 'Kakinada Rural', phone: '9701010110', image: '/images/equipment/pump-set.jpg' },
]

/* ------------------------------ Community ------------------------------ */
export interface Post { id: string; author_name: string; district: string; category: string; title: string; content: string; likes: number; created_at: string }
export const POSTS: Post[] = [
  { id: 'p1', author_name: 'Suresh Babu', district: 'Krishna', category: 'Crop Tips', title: 'Paddy tillering improved with split nitrogen', content: 'I applied urea in three splits instead of two this season and saw better tillering. Sharing in case it helps others - confirm doses with your Agriculture Officer.', likes: 24, created_at: daysAgo(0, 5) },
  { id: 'p2', author_name: 'Lakshmi Devi', district: 'Guntur', category: 'Market', title: 'Chilli prices firm at Guntur yard this week', content: 'Teja variety fetched a good price on Monday. Better to dry well and avoid moisture before bringing to the yard.', likes: 18, created_at: daysAgo(1) },
  { id: 'p3', author_name: 'Venkat Rao', district: 'Anantapur', category: 'Weather', title: 'Light showers expected - delay spraying', content: 'Forecast shows showers on Thursday evening. I am postponing pesticide spraying to Friday morning.', likes: 12, created_at: daysAgo(1, 9) },
  { id: 'p4', author_name: 'Anitha K', district: 'Chittoor', category: 'Schemes', title: 'Drip irrigation subsidy - documents I needed', content: 'Took Aadhaar, pattadar passbook, bank passbook and a recent photo to the Horticulture office. Process took two visits.', likes: 31, created_at: daysAgo(2) },
  { id: 'p5', author_name: 'Mohan Reddy', district: 'Kurnool', category: 'General', title: 'Looking for a good groundnut seed supplier', content: 'Anyone have experience with certified groundnut seed near Kurnool? Please share the shop name and rate.', likes: 6, created_at: daysAgo(3) },
]

/* ----------------------------- Notifications --------------------------- */
export const NOTIFICATIONS: Notification[] = [
  { id: 'n1', userId: 'demo-user', title: 'Rain alert for Guntur', message: 'Light to moderate rain expected in the next 48 hours. Plan spraying accordingly.', type: 'weather', isRead: false, link: '/weather', createdAt: daysAgo(0, 2) },
  { id: 'n2', userId: 'demo-user', title: 'Chilli price up', message: 'Dry chilli modal price at Guntur is up this week.', type: 'market', isRead: false, link: '/market', createdAt: daysAgo(0, 7) },
  { id: 'n3', userId: 'demo-user', title: 'PM-KISAN instalment reminder', message: 'Keep your Aadhaar-linked bank account active to receive the next instalment.', type: 'scheme', isRead: false, link: '/schemes', createdAt: daysAgo(1) },
  { id: 'n4', userId: 'demo-user', title: 'Irrigation due - Banana Grove', message: 'Last irrigation was 6 days ago. Check soil moisture before the next round.', type: 'info', isRead: true, link: '/water-management', createdAt: daysAgo(2) },
  { id: 'n5', userId: 'demo-user', title: 'Soil test suggestion', message: 'Soil test for Amaravathi Orchard is due before the next crop cycle.', type: 'success', isRead: true, link: '/soil-health', createdAt: daysAgo(4) },
]

/* ------------------------------ Expenses ------------------------------- */
export interface ExpenseRow { id: string; expense_date: string; category: string; amount: number; notes: string | null; farm_id: string | null }
export const EXPENSES: ExpenseRow[] = [
  { id: 'x1', expense_date: dateAgo(1), category: 'Fertilizers', amount: 5400, notes: 'Urea and DAP - 6 bags', farm_id: 'farm-1' },
  { id: 'x2', expense_date: dateAgo(3), category: 'Labor', amount: 7200, notes: '12 workers, 1 day', farm_id: 'farm-1' },
  { id: 'x3', expense_date: dateAgo(5), category: 'Pesticides', amount: 2300, notes: 'Chilli thrips control', farm_id: 'farm-2' },
  { id: 'x4', expense_date: dateAgo(9), category: 'Seeds', amount: 9800, notes: 'Banana tissue culture plants', farm_id: 'farm-3' },
  { id: 'x5', expense_date: dateAgo(12), category: 'Equipment', amount: 4400, notes: 'Tractor rent - 2 days', farm_id: 'farm-1' },
  { id: 'x6', expense_date: dateAgo(15), category: 'Irrigation', amount: 3100, notes: 'Drip line repair', farm_id: 'farm-3' },
]

/* ------------------------------ Market --------------------------------- */
export interface MandiRow {
  commodity: string; variety?: string; market: string; district: string
  minPrice: number; modalPrice: number; maxPrice: number; unit: string; date: string
}
const d0 = dateAgo(0)
const row = (commodity: string, market: string, district: string, min: number, modal: number, max: number, variety?: string): MandiRow =>
  ({ commodity, variety, market, district, minPrice: min, modalPrice: modal, maxPrice: max, unit: 'Rs/Quintal', date: d0 })
export const MANDI_PRICES: MandiRow[] = [
  row('Paddy(Dhan)(Common)', 'Tenali', 'Guntur', 2150, 2300, 2420, 'Common'),
  row('Paddy(Dhan)(Common)', 'Kakinada', 'East Godavari', 2100, 2260, 2380, 'Common'),
  row('Cotton', 'Adoni', 'Kurnool', 6800, 7250, 7600, 'H-4'),
  row('Cotton', 'Guntur', 'Guntur', 6700, 7150, 7500, 'H-4'),
  row('Dry Chillies', 'Guntur', 'Guntur', 14500, 17800, 20500, 'Teja'),
  row('Dry Chillies', 'Narasaraopet', 'Palnadu', 13800, 16900, 19800, 'Teja'),
  row('Groundnut', 'Anantapur', 'Anantapur', 5900, 6400, 6850, 'Bold'),
  row('Groundnut', 'Kurnool', 'Kurnool', 5800, 6300, 6700, 'Bold'),
  row('Maize', 'Eluru', 'Eluru', 2050, 2250, 2400, 'Yellow'),
  row('Maize', 'Guntur', 'Guntur', 2000, 2200, 2350, 'Yellow'),
  row('Tomato', 'Madanapalle', 'Annamayya', 1200, 1800, 2600, 'Local'),
  row('Tomato', 'Chittoor', 'Chittoor', 1100, 1650, 2400, 'Local'),
  row('Onion', 'Kurnool', 'Kurnool', 900, 1450, 1900, 'Red'),
  row('Turmeric', 'Duggirala', 'Guntur', 11200, 12800, 14000, 'Finger'),
  row('Turmeric', 'Nizamabad Link - Guntur', 'Guntur', 10900, 12400, 13600, 'Bulb'),
]

/* ------------------------------ Weather -------------------------------- */
export interface WeatherResponse {
  location: string; temperature: number; feelsLike: number; humidity: number; windSpeed: number
  description: string; source: string; updatedAt: string
  forecast: Array<{ date: string; tempMax: number; tempMin: number; description: string; rainMm: number; rainChance: number }>
  alerts: Array<{ level: 'warning' | 'danger'; text: string }>
}
const SKY = ['Partly cloudy', 'Light rain', 'Clear sky', 'Overcast', 'Moderate rain', 'Mainly clear', 'Light showers']
export function staticWeather(district: string): WeatherResponse {
  let seed = 0
  for (const ch of district) seed = (seed * 31 + ch.charCodeAt(0)) % 997
  const baseT = 28 + (seed % 5)
  const forecast = Array.from({ length: 7 }, (_, i) => {
    const desc = SKY[(seed + i * 3) % SKY.length]
    const rainy = /rain|shower/i.test(desc)
    return {
      date: new Date(Date.now() + i * 86400000).toISOString().slice(0, 10),
      tempMax: baseT + 3 + ((seed + i) % 3), tempMin: baseT - 7 + ((seed + i) % 2),
      description: desc, rainMm: rainy ? 4 + ((seed + i) % 12) : 0, rainChance: rainy ? 60 + ((seed + i) % 30) : 10 + ((seed + i) % 15),
    }
  })
  const alerts: WeatherResponse['alerts'] = []
  const heavy = forecast.find((f) => f.rainMm >= 10)
  if (heavy) alerts.push({ level: 'warning', text: `Rain of about ${heavy.rainMm} mm expected on ${heavy.date}. Avoid spraying and protect harvested produce.` })
  if (forecast.some((f) => f.tempMax >= 36)) alerts.push({ level: 'danger', text: 'High temperature expected. Irrigate in early morning or evening.' })
  return {
    location: `${district}, Andhra Pradesh`, temperature: baseT + 2, feelsLike: baseT + 4, humidity: 58 + (seed % 25), windSpeed: 9 + (seed % 8),
    description: forecast[0].description, source: 'Sample data (static demo)', updatedAt: new Date().toISOString(), forecast, alerts,
  }
}

/* ---------------------------- AI assistant (no AI) ---------------------- */
/** Pre-written Q&A so the chat screen can be demonstrated without any AI service. */
export const ASSISTANT_QA: Array<{ q: string; a: string }> = [
  { q: 'Which crop is best for black cotton soil in Guntur?', a: 'Black cotton soil holds water well, so cotton, chilli, maize and pulses do well in Guntur. Rotate with a legume (blackgram or greengram) to restore nitrogen. Your local Rythu Bharosa Kendra can confirm varieties for your mandal.' },
  { q: 'How do I control thrips in chilli?', a: 'Scout weekly and use blue sticky traps (about 8-10 per acre). Spray only if the pest crosses the threshold and use a product recommended by your Agriculture Officer. Avoid spraying before rain.' },
  { q: 'Which schemes can I apply for?', a: 'Common ones are PM-KISAN (income support), PMFBY (crop insurance), and drip irrigation subsidy through the Horticulture department. Open the Government Schemes page for eligibility and documents.' },
  { q: 'When should I irrigate banana?', a: 'Banana needs frequent light irrigation, roughly every 3-4 days in summer with drip. Check soil moisture 6 inches deep before watering. See Water Management for a sample schedule.' },
  { q: 'Mandi prices ela chudali?', a: 'Market page lo commodity select chesi Guntur, Kurnool, Anantapur mandi rates chudachu. Ivi demo sample rates.' },
]
