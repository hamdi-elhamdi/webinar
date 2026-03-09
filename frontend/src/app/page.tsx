import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroSection from '@/sections/HeroSection'
import ProblemSection from '@/sections/ProblemSection'
import InsightSection from '@/sections/InsightSection'
import SolutionSection from '@/sections/SolutionSection'
import HowItWorksSection from '@/sections/HowItWorksSection'
import ResultsSection from '@/sections/ResultsSection'
import ProofSection from '@/sections/ProofSection'
import PricingSection from '@/sections/PricingSection'
import DemoFormSection from '@/sections/DemoFormSection'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <InsightSection />
        <SolutionSection />
        <HowItWorksSection />
        <ResultsSection />
        <ProofSection />
        <PricingSection />
        <DemoFormSection />
      </main>
      <Footer />
    </>
  )
}
