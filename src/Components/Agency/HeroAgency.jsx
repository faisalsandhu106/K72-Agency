import React, { useRef } from 'react'
import { motion } from 'motion/react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

const HeroAgency = () => {
    const imgDivRef = useRef(null);
    const imgRef = useRef(null);

    gsap.registerPlugin(ScrollTrigger);

    const imgArry = [
        "pic/Carl_480x640.jpg",
        "pic/CAMILLE_480X640_2.jpg",
        "pic/MAXIME_480X640_2.jpg",
        "pic/ChantalG_480x640.jpg",
        "pic/Claire_480x640.jpg",
        "pic/HugoJoseph_480x640.jpg",
        "pic/Lawrence_480x640.jpg",
        "pic/MEGGIE_480X640_2.jpg",
        "pic/MEL_480X640.jpg",
        "pic/Michele_480X640.jpg",
        "pic/MyleneS_480x640.jpg",
        "pic/PLP2_640x960.jpg",
        "pic/Olivier_480x640.jpg",
        "pic/SophieA_480x640.jpg",
        "pic/joel_480X640_3.jpg",
    ];

    useGSAP(() => {
        gsap.to(imgDivRef.current, {
            scrollTrigger: {
                trigger: imgDivRef.current,
                // markers: true,
                start: "top 100px",
                end: "top -70%",
                pin: true,
                onUpdate: (elem) => {
                    let imgIndex;
                    if (elem.progress < 1) {
                        imgIndex = Math.floor(elem.progress * imgArry.length)
                    } else {
                        imgIndex = imgArry.length - 1
                    }
                    
                    imgRef.current.src = imgArry[imgIndex]
                }
            }
        })
    });

    return (
        <div className='px-3 py-5 w-full h-auto overflow-hidden'>
            <div ref={imgDivRef} className='absolute top-[100px] left-[30%] xs:w-[110px] xs:h-[160px] md:w-[140px] md:h-[190px] xl:w-[190px] xl:h-[260px] overflow-hidden'>
                <img ref={imgRef} className='w-full h-full object-center rounded-2xl' alt="Team-Leader" />
            </div>
            <div className='relative w-full h-auto font-[font2]'>
                <div className='xs:pt-[220px] md:pt-[300px] pb-10 w-full h-auto text-center text-[20vw] leading-[0.9]'>
                    <div className='pt-1 overflow-hidden'>
                        <motion.h1
                            initial={{ opacity: 0, y: -80, }}
                            animate={{ opacity: 1, y: 0, }}
                            transition={{ duration: 0.5, delay: 1.6, }}
                            viewport={{ once: true }}>
                            SEVEN7Y
                        </motion.h1>
                    </div>
                    <div className='overflow-hidden'>
                        <motion.h1
                            initial={{ opacity: 0, y: -100, }}
                            animate={{ opacity: 1, y: 0, }}
                            transition={{ duration: 0.5, delay: 1.8, }}
                            viewport={{ once: true }}>
                            TWO
                        </motion.h1>
                    </div>
                </div>
                <div className='w-full h-auto'>
                    <div className='flex items-center justify-end w-full'>
                        <p className='md:w-[60%] lg:w-[55%] xl:w-[50%] xs:text-[1.7em] md:text-[2em] lg:text-[2.6em] font-[font1] leading-[1.16]'>
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroAgency