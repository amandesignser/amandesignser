import { useEffect, useState } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './pages/Home/Home.jsx'
import Projects from './pages/Projects/Projects.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'
import { useTheme } from './hooks/useTheme.js'

function getHashPath() {
  const hash = window.location.hash.replace(/^#/, '')
  return hash || '/'
}

function App() {
  const [path, setPath] = useState(getHashPath)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handleHashChange = () => setPath(getHashPath())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleNavigate = (nextPath) => {
    window.location.hash = nextPath
    setPath(nextPath)
  }

  let page = <NotFound onNavigate={handleNavigate} />
  if (path === '/') {
    page = <Home />
  } else if (path === '/projects') {
    page = <Projects />
  }

  return (
    <>
      <Navbar
        currentPath={path}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="mx-auto w-full max-w-page flex-1 px-6 py-8">{page}</main>
      <Footer />
    </>
  )
}

export default App
