import React from 'react'
import { motion } from 'motion/react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const projectCart = [
  {
    id: '1',
    img: 'pic/PJC_SiteK72_Thumbnail_1280x960.jpg',
    projectName: 'Jean Coutu',
    company: 'Everyone',
    date: '2024'
  },
  {
    id: '2',
    img: 'pic/WS---K72.ca---Thumbnail.jpg',
    projectName: '',
    company: '',
    date: ''
  },
  {
    id: '3',
    img: 'pic/CF_thumbnail.jpg',
    projectName: '',
    company: '',
    date: ''
  },
  {
    id: '4',
    img: 'pic/BEST_site_Thumbnail.jpg',
    projectName: '',
    company: '',
    date: ''
  },
  {
    id: '5',
    img: 'pic/thumbnailimage_SollioAg.jpg',
    projectName: '',
    company: '',
    date: ''
  },
  {
    id: '6',
    img: 'pic/thumbnailimage_OSM.jpg',
    projectName: '',
    company: '',
    date: ''
  },
  {
    id: '7',
    img: 'pic/thumbnailimage_opto.jpg',
    projectName: '',
    company: '',
    date: ''
  },
  {
    id: '8',
    img: 'pic/OKA_thumbnail.jpg',
    projectName: '',
    company: '',
    date: ''
  },
  {
    id: '9',
    img: 'pic/opto_thumbnail2.jpg',
    projectName: '',
    company: '',
    date: ''
  },
  {
    id: '10',
    img: 'pic/thumbnailimage_shelton.jpg',
    projectName: '',
    company: '',
    date: ''
  },
]

const WorkCarts = () => {
  gsap.registerPlugin(ScrollTrigger)

  useGSAP(() => {
    gsap.from('.projectCart', {
      height: '50px',
      stagger: {
        amount: 0
      },
      scrollTrigger: {
        trigger: '.projectSection',
        // markers: true,
        start: 'top 150%',
        end: 'bottom -400%',
        scrub: true
      }
    })
  })

  return (
    <>
      <div className='pt-64 pb-1 w-full h-auto overflow-hidden'>
        <div className='px-3 w-full h-auto overflow-hidden'>
          <motion.h1
            initial={{ opacity: 0, y: 40, }}
            animate={{ opacity: 1, y: 0, }}
            transition={{ duration: 0.5, delay: 1.6, }}
            viewport={{ once: true }}
            className='xs:text-[5em] md:text-[8em] lg:text-[12em] font-[font2] uppercase'>
            Work
          </motion.h1>
        </div>
        <div className='projectSection grid xs:grid-cols-2 md:grid-cols-2 gap-x-1 w-full h-auto xs:-mt-7 md:-mt-10 lg:-mt-16'>
          {
            projectCart.map((val, index) => {
              return (
                <div key={index} className='projectCart relative pb-5 w-full h-full cursor-pointer overflow-hidden'>
                  <div className='relative group w-full xs:h-[250px] md:h-[500px] overflow-hidden'>
                    <img className='w-full h-full object-cover group-hover:scale-105 transition-all' src={val.img} alt="WorkCart_Picture" />
                    <div className='absolute top-0 left-0 flex items-center justify-center w-full h-full opacity-0 group-hover:opacity-100 transition-all text-white bg-[#0000004b]'>
                      <p className='pt-1 px-4 xs:text-[1.1em] md:text-[2.1em] lg:text-[3em] uppercase font-[font2] border-2 rounded-full'>
                        view project
                      </p>
                    </div>
                  </div>
                </div>
              )
            })
          }
        </div>
      </div>
    </>
  )
}

export default WorkCarts