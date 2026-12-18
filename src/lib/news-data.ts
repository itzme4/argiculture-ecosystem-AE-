/**
 * Dashboard "Today's News". Static demo headlines (no server).
 * Newspaper clipping photos live in public/images/news/. Without an image a crop illustration is shown.
 */
export interface NewsItem {
  id: string
  tag: string
  title: string
  te: string
  summary: string
  source: string
  crop?: 'Rice' | 'Chilli' | 'Cotton' | 'Maize'
  href: string
  image?: string
}

export const TODAY_NEWS: NewsItem[] = [
  {
    id: 'n1', tag: 'Crop practices', href: '/farms',
    title: 'Crop rotation: a practical path to healthier soil',
    te: 'పంట మార్పిడి.. నేల ఆరోగ్యానికి మేలు',
    summary: 'Alternating crops across seasons can support soil fertility and help break pest cycles. Choose a rotation that suits local soil and water conditions.',
    source: 'Newspaper feature',
    image: '/images/news/crop-rotation.jpeg',
  },
  {
    id: 'n2', tag: 'Flower farming', href: '/market',
    title: 'Chrysanthemum cultivation brings flower-farming opportunities',
    te: 'చామంతి సాగుతో పూల పంటకు అవకాశం',
    summary: 'The feature looks at chrysanthemum cultivation and care. Match varieties and planting schedules to local growing conditions and market demand.',
    source: 'Newspaper feature',
    image: '/images/news/chrysanthemum-cultivation.jpeg',
  },
  {
    id: 'n3', tag: 'Fertilizer', href: '/crop-advisor',
    title: 'Urea demand highlights the need for timely, informed use',
    te: 'యూరియా సరఫరా, వినియోగంపై రైతుల దృష్టి',
    summary: 'The report focuses on district urea demand. Check local availability with agriculture officials or a Rythu Seva Kendram, and apply fertilizer according to crop needs and official advice.',
    source: 'Newspaper feature',
    image: '/images/news/urea-supply.jpeg',
  },
  {
    id: 'n4', tag: 'Rural livelihoods', href: '/farms',
    title: 'Diverse farm activities can create livelihood opportunities',
    te: 'వైవిధ్యమైన సాగుతో ఉపాధి అవకాశాలు',
    summary: 'This feature showcases farming and allied activities that can support rural livelihoods. Consider options suited to your land, water, skills and nearby markets.',
    source: 'Newspaper feature',
    image: '/images/news/farm-livelihoods.jpeg',
  },
]
