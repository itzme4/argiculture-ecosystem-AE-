import { Bot, MapPin, Box, Sprout, Droplets, CalendarDays, CloudSun, Bug, TrendingUp, FileText, GraduationCap, Briefcase, Tractor, CloudRain, PlayCircle, type LucideIcon } from 'lucide-react'

export interface Feature {
  icon: LucideIcon
  title: string
  description: string
  bullets: string[]
  tag?: string
}
export interface FeatureGroup {
  id: string
  title: string
  blurb: string
  features: Feature[]
}

/** Every item below exists in the app (or demo). Keep this list honest: no feature is listed unless it works. */
export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: 'plan',
    title: 'Plan your farm',
    blurb: 'Put your land, soil and season on one screen.',
    features: [
      { icon: MapPin, title: 'Digital Farm Map', description: 'Draw your own farm boundary on an interactive map and save it with district, mandal and soil.', bullets: ['Draw the boundary on a real map', 'Several farms per account', 'Private to your login'] },
      { icon: Box, title: 'Interactive 3D Farm', description: 'Your crop zones and soil type shown as a 3D model you can rotate, zoom and view by day or night.', bullets: ['Crop zones with colours', 'Day and night view', '2D fallback without WebGL'], tag: '3D' },
      { icon: Sprout, title: 'Crop Advisor', description: 'Season-wise crop guidance with Andhra Pradesh varieties such as BPT 5204 paddy and Guntur chilli.', bullets: ['Kharif and Rabi picks', 'AP-specific varieties', 'Ask the AI for more'] },
      { icon: Droplets, title: 'Soil Health & Water', description: 'AP soil types (red, black cotton, alluvial) with care tips, and irrigation methods compared.', bullets: ['Care tips per soil type', 'Drip, sprinkler, AWD, flood', 'Telugu names included'] },
      { icon: CalendarDays, title: 'Crop Calendar & Farm Records', description: 'Kharif, Rabi and Zaid season calendars, plus a simple log for farm expenses and records.', bullets: ['Season calendars', 'Expense and record log', 'Your data stays yours'] },
    ],
  },
  {
    id: 'protect',
    title: 'Protect & predict',
    blurb: 'Know what is coming before it costs you a crop.',
    features: [
      { icon: CloudSun, title: 'Weather & Crop Alerts', description: 'District-level forecasts with rainfall and heat-stress alerts for your area.', bullets: ['7-day district forecast', 'Rain and heat alerts', 'Spraying and irrigation hints'] },
      { icon: Bug, title: 'Pest & Disease Guide', description: 'Common AP pests and diseases with symptoms and organic-first remedies, in Telugu and English.', bullets: ['Symptoms to look for', 'Organic remedies first', 'Ask the AI about your case'] },
      { icon: TrendingUp, title: 'Mandi Market Intelligence', description: 'Commodity prices from mandis such as Guntur, Vijayawada and Kurnool, from the government data.gov.in feed.', bullets: ['Price per quintal', 'Sample data is clearly labelled', 'Refreshed regularly'] },
    ],
  },
  {
    id: 'ask',
    title: 'Ask & learn',
    blurb: 'Answers in your own language, from sources you can trust.',
    features: [
      { icon: Bot, title: 'AI Farming Assistant', description: 'Ask in Telugu, English or Hindi by text or voice. Answers are backed by a built-in agriculture knowledge base.', bullets: ['Text and voice input', 'Telugu, English, Hindi', 'Conversation history saved to your account'], tag: 'AI' },
      { icon: FileText, title: 'Government Schemes', description: 'PM-KISAN, PMFBY, Annadata Sukhibhava and 15+ more schemes, with benefits and official portal links.', bullets: ['Benefits at a glance', 'Official portal links', 'Central and AP schemes'] },
      { icon: GraduationCap, title: 'Expert Support & Community', description: 'Reach KVK agriculture experts and share questions or experience with other farmers.', bullets: ['KVK expert contacts', 'Farmer community posts', 'Likes and discussion'] },
    ],
  },
  {
    id: 'trade',
    title: 'Work & trade',
    blurb: 'Hire hands, rent machines, with contact details kept safe.',
    features: [
      { icon: Briefcase, title: 'Agricultural Jobs', description: 'Post a farm job or find work near you, with wage, duration and skills listed.', bullets: ['Post and browse jobs', 'Filter by district', 'Phone shown only on request'] },
      { icon: Tractor, title: 'Equipment Rental', description: 'List your tractor or sprayer for rent, or find equipment in your district.', bullets: ['Rent per day', 'Filter by district', 'Phone shown only on request'] },
    ],
  },
  {
    id: 'explore',
    title: 'Try it now',
    blurb: 'No account needed for these two.',
    features: [
      { icon: CloudRain, title: 'Smart Covered Paddy Field (3D)', description: 'A simulation of a rain-covered paddy field with storm shields, drainage, a spraying drone and sensors. Values are simulated.', bullets: ['Retractable rain cover', 'Wind and cyclone strength test', 'Spray drone and sensor panel'], tag: 'Simulator' },
      { icon: PlayCircle, title: 'Live Demo', description: 'Walk through the dashboard, 3D farm, weather, market, AI preview and schemes with sample data.', bullets: ['No sign-in needed', 'Nothing is saved', 'Sample data is labelled'], tag: 'Demo' },
    ],
  },
]

export const MARQUEE_ITEMS = ['Telugu · English · Hindi', 'AI farming assistant', '3D farm twin', 'Weather alerts', 'Mandi prices', 'Government schemes', 'Pest & disease guide', 'Jobs & equipment', 'Covered paddy simulator', 'Private by design']
