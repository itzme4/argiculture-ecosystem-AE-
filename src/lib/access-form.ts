import { AP_DISTRICT_NAMES, SOIL_TYPES, WATER_SOURCES } from '@/lib/ap-data'

/**
 * GET ACCESS FORM (MVP 2)
 *
 * 1. Create the Google Form once (run `docs/google-form/create-access-form.gs` in script.google.com,
 *    it builds the form with every field below and prints the link).
 * 2. Paste the form link here. After that, every "Get Access" button opens your Google Form.
 * Until a link is pasted, "Get Access" opens the same questions inside the app (nothing is sent).
 */
export const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScg6wgm-KDBF1JIrj_JEMxAKeJRX_NwPG7EnoUOl_csGvhAuQ/viewform' // e.g. 'https://docs.google.com/forms/d/e/XXXXXXXX/viewform'

export const GET_ACCESS_HREF = GOOGLE_FORM_URL || '/get-access'
export const GET_ACCESS_EXTERNAL = Boolean(GOOGLE_FORM_URL)

export type FieldType = 'text' | 'tel' | 'email' | 'number' | 'paragraph' | 'radio' | 'checkbox' | 'dropdown' | 'consent'

export interface AccessField {
  id: string
  label: string
  type: FieldType
  required: boolean
  options?: string[]
  hint?: string
  placeholder?: string
}

export const ACCESS_FIELDS: AccessField[] = [
  { id: 'name', label: 'Full name', type: 'text', required: true, placeholder: 'Ramesh Reddy' },
  { id: 'phone', label: 'Mobile / WhatsApp number', type: 'tel', required: true, placeholder: '10-digit number', hint: 'We contact you here when your access is ready.' },
  { id: 'email', label: 'Email address', type: 'email', required: true, placeholder: 'name@example.com' },
  { id: 'role', label: 'I am a', type: 'radio', required: true, options: ['Farmer', 'Landowner', 'Agricultural worker', 'Agriculture expert / officer', 'FPO / farmer collective', 'Other'] },
  { id: 'district', label: 'District', type: 'dropdown', required: true, options: AP_DISTRICT_NAMES },
  { id: 'mandal', label: 'Mandal', type: 'text', required: true },
  { id: 'village', label: 'Village', type: 'text', required: true },
  { id: 'language', label: 'Preferred language', type: 'radio', required: true, options: ['Telugu', 'English', 'Hindi'] },
  { id: 'land', label: 'Total land (acres)', type: 'number', required: true, hint: 'Enter 0 if you do not own or lease land.' },
  { id: 'crops', label: 'Main crops you grow', type: 'checkbox', required: true, options: ['Paddy', 'Cotton', 'Chilli', 'Maize', 'Sugarcane', 'Banana', 'Turmeric', 'Groundnut', 'Other'] },
  { id: 'soil', label: 'Soil type', type: 'dropdown', required: false, options: SOIL_TYPES },
  { id: 'water', label: 'Water source', type: 'checkbox', required: false, options: WATER_SOURCES.filter((w) => w !== 'Unknown') },
  { id: 'features', label: 'Features you want to use', type: 'checkbox', required: true, options: ['AI Assistant (Telugu / English)', 'Crop Advisor', 'Weather alerts', 'Mandi prices', 'Government schemes', '2D aerial farm view', '3D smart paddy field', 'Jobs & workers', 'Equipment'] },
  { id: 'heard', label: 'How did you hear about us?', type: 'dropdown', required: false, options: ['Friend or family', 'WhatsApp', 'Social media', 'Rythu Seva Kendram / agriculture office', 'FPO / farmer group', 'News', 'Other'] },
  { id: 'message', label: 'Anything else you want to tell us?', type: 'paragraph', required: false },
  { id: 'consent', label: 'I agree to be contacted about my access request.', type: 'consent', required: true },
]
