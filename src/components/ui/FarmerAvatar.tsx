import Image from 'next/image'
import farmer from '@/assets/farmer-mascot.webp'
import farmerSmall from '@/assets/farmer-mascot-sm.webp'

interface Props {
  /** "hero" uses the large file, "compact" the small one (login panel, chat bubbles). */
  variant?: 'hero' | 'compact'
  priority?: boolean
  className?: string
}

/** The Agriculture Ecosystem mascot (transparent WebP, pre-compressed). */
export default function FarmerAvatar({ variant = 'hero', priority = false, className = '' }: Props) {
  const src = variant === 'hero' ? farmer : farmerSmall
  return (
    <Image
      src={src}
      alt="Smiling farmer mascot in a white turban and green scarf, holding a hoe and giving a thumbs up"
      priority={priority}
      sizes={variant === 'hero' ? '(min-width: 1024px) 460px, 80vw' : '(min-width: 1024px) 300px, 60vw'}
      className={className}
      placeholder="empty"
      draggable={false}
    />
  )
}
