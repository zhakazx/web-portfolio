import { createFileRoute } from '@tanstack/react-router'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'

function ContactPage() {
  return (
    <div className="ivory flex min-h-svh flex-col">
      <SiteHeader />
      <main className="wrap board grow content-start pb-10 lg:pb-14">
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export const Route = createFileRoute('/contact')({
  head: () => ({ meta: [{ title: 'Contact - Zhaka Hidayat Yasir' }] }),
  component: ContactPage,
})
