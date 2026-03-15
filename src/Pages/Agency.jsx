import HeroAgency from '../Components/Agency/HeroAgency'
import StrategyContent from '../Components/Agency/StrategyContent'
import TeamIntroduction from '../Components/Agency/TeamIntroduction'
import ViewallProjects from '../Components/Agency/ViewallProjects'
import Footer from '../Components/Common/Footer'
import SEO from '../Components/Common/SEO'

const Agency = () => {
  return (
    <>
      <SEO title="Agency | K72 Agency" desc="This is Agency Page Our Website K72 Agency" />
      
      <div className='w-full h-auto'>
        {/* Section No 1 */}
        <HeroAgency />

        {/* Section No 2 */}
        <StrategyContent />

        {/* Section No 3 */}
        <div className='w-full h-full'>
          <TeamIntroduction />
        </div>

        {/* Section No 4 */}
        <div className='w-full h-full'>
          <ViewallProjects />
        </div>

        {/* Footer Section */}
        <div className='w-full h-full'>
          <Footer />
        </div>
      </div>
    </>
  )
}

export default Agency