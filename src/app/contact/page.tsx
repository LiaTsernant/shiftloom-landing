import Header from '@/components/landing/Header'
import ContactSection from '@/components/landing/ContactSection'
import Footer from '@/components/landing/Footer'

// This file is the /contact page — its path in the filesystem (src/app/contact/page.tsx)
// is what makes it available at the /contact URL.
export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        {/* ContactSection contains the actual form and submission logic. */}
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
