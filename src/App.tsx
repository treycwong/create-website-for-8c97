import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { FeaturesBar } from './components/FeaturesBar'

function App() {
  return (
    <div className="relative min-h-screen bg-[#09090b] text-moon-warm font-sans selection:bg-white/10 selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesBar />
      </main>

      {/* Global subtle noise overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.015] z-[100]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />
    </div>
  )
}

export default App
