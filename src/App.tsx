import Header from './landing/Header'
import HeroSection from './landing/HeroSection'
import StatsSection from './landing/StatsSection'
import FeaturesSection from './landing/FeaturesSection'
import HowItWorksSection from './landing/HowItWorksSection'
import FinalCTASection from './landing/FinalCTASection'
import FooterSection from './landing/FooterSection'

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1C1C]">
      <Header />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <FinalCTASection />
      <FooterSection />
    </div>
  )
}
