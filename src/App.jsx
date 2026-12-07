import { FloatingWaveButton } from './components/FloatingWaveButton'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { WorkPage } from './pages/WorkPage'
import { RouterProvider } from './router/RouterContext'
import { useRouter } from './router/useRouter'

function PageView() {
  const { path } = useRouter()

  if (path === '/about') return <AboutPage />
  if (path === '/work') return <WorkPage />
  if (path.startsWith('/work/')) {
    const slug = path.slice('/work/'.length)
    return <ProjectDetailPage slug={slug} />
  }
  if (path === '/experience') return <ExperiencePage />
  if (path === '/contact') return <ContactPage />
  return <HomePage />
}

export function App() {
  return (
    <RouterProvider>
      <div className="app-shell">
        <Navbar />
        <PageView />
        <Footer />
        <FloatingWaveButton />
      </div>
    </RouterProvider>
  )
}

export default App
