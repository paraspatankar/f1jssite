import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import StatsStrip from '@/components/StatsStrip'
import QuickStart from '@/components/QuickStart'
import Features from '@/components/Features'
import ApiReference from '@/components/ApiReference'
import Limitations from '@/components/Limitations'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      {/* Fixed top accent stripe */}
      <div className="track-stripe" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <StatsStrip />
        <QuickStart />
        <Features />
        <ApiReference />
        <Limitations />
      </main>

      <Footer />
    </>
  )
}
