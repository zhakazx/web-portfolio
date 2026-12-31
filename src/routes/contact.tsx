import { createFileRoute } from '@tanstack/react-router'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'
import { seo } from '@/lib/seo'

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
  head: () =>
    seo({
      path: '/contact',
      title: 'Contact - Zhaka Hidayat Yasir',
      description:
        'Get in touch with Zhaka Hidayat Yasir, a fullstack developer in Makassar, Indonesia, about a project or a job.',
    }),
  component: ContactPage,
})
