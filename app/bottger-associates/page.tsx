import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bottger & Associates × Daily Grind Media — Pre-Discovery Proposal',
  robots: { index: false, follow: false },
}

export default function BottgerAssociatesProposal() {
  return (
    <main className="h-screen w-full overflow-hidden">
      <iframe
        title="Bottger & Associates × Daily Grind Media proposal"
        src="/bottger-associates.html"
        className="h-full w-full border-0"
        allow="fullscreen"
        allowFullScreen
      />
    </main>
  )
}
