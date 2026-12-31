import { createFileRoute } from '@tanstack/react-router'
import AboutSection from '@/components/sections/AboutSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
import SkillsSection from '@/components/sections/SkillsSection'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'
import { seo } from '@/lib/seo'

function AboutPage() {
  return (
    <div className="ivory flex min-h-svh flex-col">
      <SiteHeader />
      <main className="wrap board grow content-start pb-10 lg:pb-14">
        <AboutSection />
        <SkillsSection />
        <AchievementsSection />
      </main>
      <Footer />
    </div>
  )
}

export const Route = createFileRoute('/about')({
  head: () =>
    seo({
      path: '/about',
      title: 'About - Zhaka Hidayat Yasir',
      description:
        'About Zhaka Hidayat Yasir, a fullstack developer in Makassar, Indonesia: background, skills, and competition medals.',
    }),
  component: AboutPage,
})
