import Header from '@/components/landing/Header'
import HeroSection from '@/components/landing/HeroSection'
import ProblemSection from '@/components/landing/ProblemSection'
import MethodSection from '@/components/landing/MethodSection'
import ContactSection from '@/components/landing/ContactSection'
import Footer from '@/components/landing/Footer'

// This file is the home page — it maps to the "/" route automatically because
// it lives at src/app/page.tsx (Next.js App Router convention).
// Adding a new route is as simple as creating src/app/<name>/page.tsx.
export default function HomePage() {
  return (
    // <> </> is a React Fragment — a wrapper with no extra HTML element in the output.
    <>
      <Header />
      {/* <main> tells the browser (and screen readers) this is the primary content. */}
      <main>
        <HeroSection />
        <ProblemSection />
        <MethodSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
