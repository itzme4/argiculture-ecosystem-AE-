export interface User {
  id: string
  email: string | null
  fullName: string | null
  phone: string | null
  role: UserRole
  district: string | null
  mandal: string | null
  village: string | null
  preferredLanguage: Language
  onboardingCompleted: boolean
  avatarUrl: string | null
  isDemo: boolean
}

export type UserRole =
  | 'farmer'
  | 'landowner'
  | 'agricultural_worker'
  | 'agriculture_expert'
  | 'admin'

export type Language = 'te' | 'en' | 'hi'

export interface Farm {
  id: string
  userId: string
  name: string
  district: string | null
  mandal: string | null
  village: string | null
  landSize: number | null
  landUnit: string | null
  soilType: string | null
  waterSource: string | null
  ownershipType: string | null
  boundaryGeoJson: GeoJSONPolygon | null
  centerLat: number | null
  centerLng: number | null
  farmConfig3d: Farm3DConfig | null
  isDemo: boolean
  createdAt: string
  updatedAt: string
}

export interface GeoJSONPolygon {
  type: 'Polygon'
  coordinates: number[][][]
}

export interface Farm3DConfig {
  dimensions: { width: number; height: number; depth: number }
  cropZones: CropZone[]
  irrigationRoutes: IrrigationRoute[]
  structures: FarmStructure[]
}

export interface CropZone {
  id: string
  name: string
  x: number
  z: number
  width: number
  depth: number
  cropType: string
  color: string
}

export interface IrrigationRoute {
  id: string
  points: [number, number, number][]
  type: 'drip' | 'sprinkler' | 'flood' | 'channel'
}

export interface FarmStructure {
  id: string
  type: 'building' | 'tree' | 'well' | 'pump' | 'equipment'
  x: number
  z: number
  rotation: number
}

export interface GovernmentScheme {
  id: string
  name: string
  nameTe: string | null
  category: string
  level: 'central' | 'state'
  state: string | null
  description: string
  descriptionTe: string | null
  benefits: string
  eligibility: string
  documentsRequired: string[] | null
  applicationProcess: string | null
  officialLink: string | null
  sourceLink: string | null
  lastVerified?: string | null
  status: 'active' | 'inactive' | 'unknown'
  isFeatured: boolean
}

export interface AIMessage {
  id: string
  conversationId: string
  userId: string
  role: 'user' | 'assistant'
  content: string
  sources: AISource[] | null
  createdAt: string
}

export interface AISource {
  title: string
  url: string | null
  excerpt: string
  publishedDate: string | null
}

export interface WeatherData {
  location: string
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  description: string
  icon: string
  forecast: WeatherForecastDay[]
  updatedAt: string
}

export interface WeatherForecastDay {
  date: string
  tempMax: number
  tempMin: number
  description: string
  icon: string
  precipitation: number
}

export interface MarketPrice {
  commodity: string
  market: string
  district: string
  modalPrice: number
  minPrice: number
  maxPrice: number
  unit: string
  date: string
  source: string
}

export interface OnboardingData {
  step: number
  personalDetails: {
    fullName: string
    phone: string
    email: string
    district: string
    mandal: string
    village: string
    preferredLanguage: Language
  }
  farmerBackground: {
    farmingStatus: string
    isLandowner: boolean
    isAgriculturalWorker: boolean
    planningToStart: boolean
    isStudent: boolean
  }
  farmingDetails: {
    ownershipType: string
    landSize: string
    landUnit: string
    soilType: string
    irrigationSource: string
    currentSeason: string
    currentCrops: string[]
    farmingExperience: string
  }
  goals: string[]
  preferences: {
    language: Language
    voiceInteraction: boolean
    notifications: boolean
    measurementUnit: string
  }
  farmSetup: 'now' | 'later' | null
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'info' | 'warning' | 'success' | 'error' | 'weather' | 'scheme' | 'market'
  isRead: boolean
  link: string | null
  createdAt: string
}
