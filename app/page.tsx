
import CategoriesSection from '../components/CategoriesSection'
import Hero from '../components/main/Hero'
import Footer from '../components/main/Footer'

export default function LandingPage() {
  return (
    // <main className="min-h-screen">
    //   <HeroSection />
    //   <CategoriesSection />
    // </main>

    <main className='h-screen w-full'>
           <div className="flex flex-col  gap-20">
            <Hero/>
            <CategoriesSection/>
            <Footer/>
            </div>
    </main>
  )
}