import { createFileRoute } from '@tanstack/react-router'
import AboutSection from '@/components/sections/AboutSection'
import GitHubSection from '@/components/sections/GitHubSection'
import SkillsSection from '@/components/sections/SkillsSection'
import AchievementsSection from '@/components/sections/AchievementsSection'
// import ProjectsSection from '@/components/sections/ProjectsSection'
import ContactSection from '@/components/sections/ContactSection'
// import Separator from '@/components/Separator'
import Footer from '@/components/Footer'
// import LoadingScreen from '@/components/LoadingScreen'

function App() {
  return (
    <>
      {/* <LoadingScreen /> */}
      <div className="min-h-screen bg-background">
        <main className="w-full overflow-y-auto">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8 lg:py-12 space-y-8">
            <AboutSection />
            {/* <Separator /> */}
            <GitHubSection />
            {/* <Separator /> */}
            <SkillsSection />
            {/* <Separator /> */}
            <AchievementsSection />
            {/* <Separator /> */}
            {/* <ProjectsSection /> */}
            {/* <Separator /> */}
            <ContactSection />
            <Footer />
          </div>
        </main>
      </div>
    </>
  )
}

export const Route = createFileRoute('/')({ component: App })
