import { DashboardLayout } from './components/dashboard/DashboardLayout'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { TechStack } from './components/TechStack'

function App() {
  return (
    <DashboardLayout>
      <Hero />
      <TechStack />
      <Experience />
      <Projects />
      <Education />
      <Footer />
    </DashboardLayout>
  )
}

export default App
