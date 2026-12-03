import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Fill the Bays · Daily Grind Media for Indoor Golf',
}

export default function GolfOffer() {
  return (
    <main className="h-screen w-full overflow-hidden">
      <iframe
        title="Fill the Bays · Daily Grind Media for indoor golf"
        src="/golf.html"
        className="h-full w-full border-0"
      />
    </main>
  )
}
