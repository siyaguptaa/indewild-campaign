import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'

import Hero from './components/sections/Hero.jsx'
import AboutLaunch from './components/sections/AboutLaunch.jsx'
import BrandStory from './components/sections/BrandStory.jsx'
import ConsumerInsight from './components/sections/ConsumerInsight.jsx'
import BigIdea from './components/sections/BigIdea.jsx'
import CampaignFilm from './components/sections/CampaignFilm.jsx'
import Gallery from './components/sections/Gallery.jsx'
import ProductBenefits from './components/sections/ProductBenefits.jsx'
import SocialLaunch from './components/sections/SocialLaunch.jsx'
import RetailExperience from './components/sections/RetailExperience.jsx'
import EmailCampaign from './components/sections/EmailCampaign.jsx'
import PRLaunch from './components/sections/PRLaunch.jsx'
import OOHCampaign from './components/sections/OOHCampaign.jsx'
import Merchandise from './components/sections/Merchandise.jsx'
import Timeline from './components/sections/Timeline.jsx'
import SuccessMetrics from './components/sections/SuccessMetrics.jsx'
import Reflection from './components/sections/Reflection.jsx'
import CampaignInWild from './components/sections/CampaignInWild.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink font-body">
      <Loader />
      <Navbar />

      <main>
        {/* 1. Hero */}
        <Hero />
        {/* 2. About the Launch */}
        <AboutLaunch />
        {/* 3. Brand Story & Vision */}
        <BrandStory />
        {/* 4. The Consumer Insight */}
        <ConsumerInsight />
        {/* 5. Campaign Big Idea */}
        <BigIdea />
        {/* 6. Campaign Film */}
        <CampaignFilm />
        {/* 7. Hero Campaign Photography */}
        <Gallery />
        {/* 8. Product Benefits */}
        <ProductBenefits />
        {/* 9. Social Launch */}
        <SocialLaunch />
        {/* 10. Retail Launch Experience */}
        <RetailExperience />
        {/* 11. Email Campaign */}
        <EmailCampaign />
        {/* 12. PR Launch */}
        <PRLaunch />
        {/* 13. OOH Campaign */}
        <OOHCampaign />
        {/* 14. Merchandise & Brand Extensions */}
        <Merchandise />
        {/* 15. Campaign Timeline */}
        <Timeline />
        {/* 16. Success Metrics */}
        <SuccessMetrics />
        {/* 17. Reflection */}
        <Reflection />
        {/* 18. Campaign in the Wild */}
        <CampaignInWild />
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
