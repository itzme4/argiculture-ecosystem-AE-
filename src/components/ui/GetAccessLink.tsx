import Link from 'next/link'
import type { ReactNode } from 'react'
import { GET_ACCESS_EXTERNAL, GET_ACCESS_HREF } from '@/lib/access-form'

/** "Get Access" button: opens the Google Form when its link is set in access-form.ts, otherwise the in-app form. */
export default function GetAccessLink({ className, children, onClick }: { className?: string; children: ReactNode; onClick?: () => void }) {
  if (GET_ACCESS_EXTERNAL) {
    return (
      <a href={GET_ACCESS_HREF} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    )
  }
  return (
    <Link href={GET_ACCESS_HREF} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
