import { motion } from 'motion/react'
import React from 'react'

const StrategyBlog = [
  {
    id: 1,
    content: "Our Work_ Born in curiosity, raised by dedication and fed with a steady diet of creativity.",
    delay: '0.2'
  },
  {
    id: 2,
    content: "Our Creative_ Simmering in an environment where talent can come to a full boil. Encouraged to become the best versions of ourselves.",
    delay: '0.4'
  },
  {
    id: 3,
    content: "Our Culture_ We’re open to each other. Period. The team works together to create a space that makes us proud.",
    delay: '0.6'
  },
]

const imageAnimation = {
  hidden: {
    opacity: 0,
    x: -40,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.2, // Stagger children by 0.1 seconds
      delayChildren: 0.5, // Delay all children animations by 0.5 seconds
    },
  },
};

const StrategyContent = () => {
  return (
    <div className='xs:px-4 md:px-8 lg:px-20 xl:px-40 py-40 w-full h-auto xs:text-[1.1em] lg:text-[1.25em] font-[font2] leading-[1.3]'>
      <div className='grid xs:grid-cols-2 md:grid-cols-3'>
        <div className=''>
          Expertise
        </div>
        <div className='md:col-span-2'>
          <p>Strategy</p>
          <p>Advertising</p>
          <p>Branding</p>
          <p>Design</p>
          <p>Content</p>
        </div>
      </div>
      <motion.div
        initial={"hidden"}
        whileInView={"show"}
        variants={imageAnimation}
        viewport={{ once: true, }}
        className='grid xs:grid-cols-1 md:grid-cols-3 mt-10 md:gap-x-8 lg:gap-x-12 xl:gap-x-16 overflow-hidden '>
        {
          StrategyBlog.map((item, id) => {
            return (
              <motion.div
                key={id}
                className='xs:mt-8 md:mt-20 lg:mt-28 xl:mt-32'
                variants={imageAnimation}>
                {item.content}
              </motion.div>
            )
          })
        }
      </motion.div>
    </div>
  )
}

export default StrategyContent