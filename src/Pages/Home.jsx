import React from 'react'
import HeroVideo from '../Components/Home/HeroVideo'
import HeroContent from '../Components/Home/HeroContent'
import SEO from '../Components/Common/SEO'

const Home = () => {
  return (
    <>
      <SEO title="Home | K72 Agency" desc="This is Home Page Our Website K72 Agency" />
      
      <div className='w-full h-screen'>
        <div className='fixed top-0 left-0 w-full h-auto'>
          <HeroVideo />
        </div>
        <div className='relative top-0 left-0 w-full h-screen'>
          <HeroContent />
        </div>
      </div>
    </>
  )
}

export default Home