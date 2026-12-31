import { createFileRoute } from '@tanstack/react-router'
import AboutSection from '@/components/sections/AboutSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
import SkillsSection from '@/components/sections/SkillsSection'
import Footer from '@/components/Footer'
import SiteHeader from '@/components/SiteHeader'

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
  head: () => ({ meta: [{ title: 'About - Zhaka Hidayat Yasir' }] }),
  component: AboutPage,
})
