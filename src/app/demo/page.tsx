import { redirect } from 'next/navigation'

/** The demo IS the app: /demo simply opens the full demo dashboard. */
export default function DemoPage() {
  redirect('/dashboard')
}
