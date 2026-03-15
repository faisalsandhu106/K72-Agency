import React from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { motion } from 'motion/react';

const ContactComp = () => {

    const TextAnimation = {
        hidden: {
            opacity: 0,
            y: -40,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.4,
                staggerChildren: 0.2, // Stagger children by 0.1 seconds
                delayChildren: 1, // Delay all children animations by 0.5 seconds
            },
        },
    };

    gsap.registerPlugin(ScrollTrigger)
    useGSAP(() => {
        gsap.to('.upDownMarqee', {
            rotate: '8deg',
            duration: '2',
            scrollTrigger: {
                trigger: '.upDownMarqee',
                // markers: true,
                start: "top 40%",
                end: "top 100%",
                scrub: true,
            }
        })
    })

    return (
        <div className='w-full min-h-screen text-[#FFFFFF] bg-black overflow-hidden'>
            <div className='grid xs:grid-cols-1 md:grid-cols-4 gap-y-6 xs:pt-24 lg:pt-28 xl:pt-10 px-3 w-full h-auto'>
                <div className='flex xs:items-center md:items-end xs:justify-center md:justify-start md:pl-1 lg:md:pl-5 xl:md:pl-10 xs:order-2 md:order-1'>
                    <div className='xs:text-[1.05em] md:text-[0.9em] xl:text-[1em] font-[font2] text-center'>
                        <p>Onscreen or in an office.</p>
                        <p>Here. There.</p>
                        <p>Anywhere.</p>
                    </div>
                </div>
                <motion.div
                    initial={"hidden"}
                    animate={"show"}
                    variants={TextAnimation}
                    className='md:col-span-2 xs:text-[20vw] md:text-[10vw] lg:text-[11vw] xl:text-[9.2vw] font-[font1] uppercase text-center text-nowrap xs:order-1 md:order-2'>
                    <div className='flex items-center justify-center pt-1 xs:h-[20vw] md:h-[10vw] lg:h-[11vw] xl:h-[8.6vw] overflow-hidden'>
                        <motion.h1
                            variants={TextAnimation}>
                            talk To
                        </motion.h1>
                    </div>
                    <div className='flex items-center justify-center pt-1 xs:h-[20vw] md:h-[10vw] lg:h-[11vw] xl:h-[8.6vw] overflow-hidden'>
                        <motion.h1
                            variants={TextAnimation}>
                            about
                        </motion.h1>
                    </div>
                    <div className='flex items-center justify-center pt-1 xs:h-[20vw] md:h-[10vw] lg:h-[11vw] xl:h-[8.6vw] overflow-hidden'>
                        <motion.h1
                            variants={TextAnimation}>
                            your
                        </motion.h1>
                    </div>
                    <div className='flex items-center justify-center pt-1 xs:h-[20vw] md:h-[10vw] lg:h-[11vw] xl:h-[8.6vw] overflow-hidden'>
                        <motion.h1
                            variants={TextAnimation}>
                            project
                        </motion.h1>
                    </div>
                </motion.div>
                <div className='flex xs:items-center md:items-end xs:justify-center md:justify-end md:pr-1 lg:md:pr-5 xl:md:pr-10 xs:order-3 md:order-3'>
                    <p className='xs:text-[1.05em] md:text-[0.9em] xl:text-[1em] font-[font2] text-center hover:underline hover:text-[#D3FD50] transition-all cursor-pointer'>
                        525 Av. Viger O - Suite 400
                        <br />
                        Montréal, QC H2Z 1G6 →
                    </p>
                </div>
            </div>

            <div className='xs:py-24 md:py-32 xl:py-40 w-full h-auto'>
                <div className='upDownMarqee w-fit h-auto text-black bg-[#D3FD50] hover:bg-white select-none rotate-[-8deg] transition-all duration-500'>
                    <div className='marqueeAnimatonleft flex items-center justify-start xs:gap-x-5 md:gap-x-10 pt-1 w-fit h-auto text-[8vw] font-[font2] uppercase text-nowrap'>
                        <p>Hello@k72.ca</p>
                        <p>Hello@k72</p>
                    </div>
                </div>
            </div>

            <div className='flex flex-col items-center justify-center xs:gap-y-7 lg:gap-y-10 py-10 w-full h-auto'>
                <div className='w-fit h-auto text-[0.98em] font-[font2] uppercase'>
                    <p>Follow us</p>
                </div>
                <div className='flex items-center justify-center xs:gap-x-3 md:gap-x-2 w-fit h-auto xs:text-[2em] md:text-[2.2em] lg:text-[2.8em] xl:text-[2.6em] uppercase tracking-[0.5px] font-[font2]'>
                    {['fb', 'ig', 'in', 'be'].map((val, idex) => {
                        return <p key={idex} className='flex items-center justify-center pt-[6px] xs:w-[54px] xs:h-[46px] md:w-[60px] md:h-[50px] lg:w-[70px] lg:h-[58px] xl:w-[68px] xl:h-[56px] border-2 xs:rounded-2xl md:rounded-2xl cursor-pointer hover:text-[#D3FD50] hover:border-[#D3FD50]'>{val}</p>
                    })}
                </div>
            </div>
        </div>
    )
}

export default ContactComp