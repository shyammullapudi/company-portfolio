import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import ScrollToTop from '../components/ScrollToTop'

function MainLayout() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = window.localStorage.getItem('theme')
    return savedTheme === 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((value) => !value)} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
