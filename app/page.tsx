
import CategoriesSection from '../components/CategoriesSection'
import Hero from '../components/main/Hero'
import StatsSection from '../components/main/StatsSection'
import Footer from '../components/main/Footer'

export default function LandingPage() {
  return (


    <main className='h-screen w-full'>
      <div className="flex flex-col  gap-20">
        <Hero />
        <CategoriesSection />
        <StatsSection />
        <Footer />
      </div>
    </main>
  )
}