import React from 'react'
import WorkCarts from '../Components/Project/WorkCarts'
import Footer from '../Components/Common/Footer'
import SEO from '../Components/Common/SEO'

const Projects = () => {
  return (
    <>
      <SEO title="Project | K72 Agency" desc="This is Project Page Our Website K72 Agency" />

      {/* Project Hero Section */}
      <div className='w-full h-full'>
        <WorkCarts />
      </div>

      {/* Footer Section */}
      <div className='w-full h-full'>
        <Footer />
      </div>
    </>
  )
}

export default Projects