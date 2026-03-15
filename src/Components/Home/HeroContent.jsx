import React from 'react'
import HeroVideo from './HeroVideo'
import { TfiWorld } from 'react-icons/tfi'
import { NavLink } from 'react-router-dom'
import { motion } from 'motion/react'

const imageAnimation = {
  hidden: {
    opacity: 0,
    y: -40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      staggerChildren: 0.2, // Stagger children by 0.1 seconds
      delayChildren: 1.3, // Delay all children animations by 0.5 seconds
    },
  },
};

const HeroContent = () => {
  return (
    <div className='flex flex-col items-center justify-between px-3 w-full h-screen text-[#FFFFFF] '>
      <motion.div
        initial={"hidden"}
        animate={"show"}
        variants={imageAnimation}
        viewport={{ once: true, }}
        className='xs:pt-40 md:pt-28 xl:pt-20 w-full h-auto xs:text-[12vw] xl:text-[10vw] text-center uppercase xs:leading-[10vw] xl:leading-[8.6vw] font-[font1]'>
        <div className='pt-2 overflow-hidden'>
          <motion.h1
            variants={imageAnimation}>
            The spark for
          </motion.h1>
        </div>
        <div className='overflow-hidden'>
          <motion.h1
            variants={imageAnimation}
            className='flex items-center justify-center'>
            all
            <div className='flex items-center justify-center mb-2 xs:w-24 xs:h-14 md:w-44 md:h-20 lg:w-52 lg:h-28 object-center rounded-full overflow-hidden '>
              <HeroVideo />
            </div>
            things
          </motion.h1>
        </div>
        <div className='overflow-hidden'>
          <motion.h1
            variants={imageAnimation}>
            creative
          </motion.h1>
        </div>
      </motion.div>
      <div className='xs:pt-28 md:pt-20 xl:pt-16 w-full h-auto font-[font1]'>
        <div className='flex items-center justify-end w-full'>
          <p className=' md:w-1/2 xl:w-1/3 text-[1.07em]'>
            K72 is an agency that builds brands from every angle. Today, tomorrow and years from now. We think the best sparks fly when comfort zones get left behind and friction infuses our strategies, brands and communications with real feeling. We’re transparent, honest and say what we mean, and when we believe in something, we’re all in.</p>
        </div>
        <div className='flex md:items-end justify-start xs:flex-col md:flex-row xs:pt-14 xl:pt-24 pb-3 md:gap-x-10 lg:gap-x-14 xl:gap-x-16 gap-y-4 w-full h-auto'>
          <div className='flex items-center gap-x-2 w-fit hover:text-[#D3FD50]'>
            <TfiWorld />
            <p>MONTREAL_</p>
          </div>
          <div className='flex items-center justify-center gap-x-7 w-fit xs:text-[5.4vw] md:text-[4.6vw] xl:text-[4.2vw] font-[font2] xs:leading-[1.8] md:leading-[1.6] xl:leading-[1.2]'>
            <NavLink to="/Projects" className="px-8 py-0 bg-transparent rounded-full border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] duration-150 ease-in-out">
              Projects
            </NavLink>
            <NavLink to="/Agency" className="px-8 py-0 bg-transparent rounded-full border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] duration-150 ease-in-out">
              Agency
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroContent