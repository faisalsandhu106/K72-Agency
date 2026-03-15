import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef, useState } from 'react'
import { IoCloseOutline } from 'react-icons/io5'
import { NavLink } from 'react-router-dom'
import NavMarqueeAnimation from './NavMarqueeAnimation'

const NavBarMarqeeAnimation = [
    {
        id: "1",
        img: "/pic/PJC_SiteK72_Thumbnail_640x290.jpg",
        title: 'Work',
        marqueeText: 'see everything'
    },
    {
        id: "2",
        img: "/pic/Claire_640X290.jpg",
        title: 'Agency',
        marqueeText: 'know us'
    },
    {
        id: "3",
        img: "/pic/PLP_640x280.jpg",
        title: 'contact',
        marqueeText: 'send us a fax'
    },
    {
        id: "4",
        img: "/pic/ier.com-16107673482102220.gif",
        title: 'blog',
        marqueeText: 'read articles'
    },

]

const Header = () => {
    const [isNav, setIsNav] = useState(false)

    const toggleNavbar = () => {
        setIsNav(!isNav)
    };

    const closeBtnAnimate = useRef(null)
    const NavContent = useRef(null)

    useGSAP(() => {
        const tl = gsap.timeline()

        tl.from('.NavStair', {
            height: 0,
            stagger: {
                amount: -0.27
            }
        })

        tl.from(closeBtnAnimate.current, {
            opacity: 0,
            x: 10,
        }, [0.1])

        tl.from(NavContent.current, {
            opacity: 0,
            delay: 0.2,
            duration: 0.3,
            translateY: -30,
        }, [0.3])

    }, [isNav])

    useGSAP(() => {
        const tl = gsap.timeline()

        tl.to('.NavStair', {
            height: '100%',
            stagger: {
                amount: 0.2
            }
        })

        tl.to(closeBtnAnimate.current, {
            opacity: 0,
            x: 10,
        }, [0.1])

        tl.to(NavContent.current, {
            opacity: 0,
            delay: 0.3,
            duration: 0.3,
            translateY: 20

        }, [0.3])

    }, [setIsNav])

    return (
        <header className='w-full h-auto overflow-hidden'>
            <div className='fixed top-0 z-40 flex items-start justify-between w-full h-auto'>
                <NavLink to={"/"} className='xs:w-24 md:w-28 lg:w-36'>
                    <svg className='p-3 w-full h-full object-cover origin-top' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
                        <path fill='white' d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                    </svg>
                </NavLink>
                <div onClick={toggleNavbar} className='relative z-[1] group flex items-center justify-end xs:w-28 md:w-36 lg:w-40 h-auto cursor-pointer overflow-hidden rounded-bl-sm bg-black'>
                    {
                        isNav ?
                            <div ref={closeBtnAnimate} className='flex items-center justify-center xs:text-[4.4em] md:text-[5em] lg:text-[6.6em] xl:text-[6em]'>
                                <IoCloseOutline className='w-full h-full font-thin text-white' />
                            </div>
                            :
                            <div className='flex flex-col justify-center items-end gap-y-[6px] pr-5 xs:h-10 md:h-11 lg:h-12 xl:h-10'>
                                <div className='xs:w-10 md:w-14 lg:w-14 h-0.5 text-white bg-white'></div>
                                <div className='xs:w-5 md:w-8 lg:w-8 h-0.5 text-white bg-white'></div>
                            </div>
                    }

                    {/*------------- OverLayout Div-----------------*/}
                    <div className='absolute -top-full left-0 z-[-1] md:group-hover:top-0 w-full h-full transition-all duration-150 bg-[#D3FD50]'>
                    </div>
                    {/*------------- OverLayout Div-----------------*/}
                </div>
            </div>
            <div className='w-full h-auto overflow-hidden'>
                {
                    isNav && (
                        <div className='fixed z-30 flex flex-col w-full h-screen text-white overflow-hidden'>
                            {/*------------- NavBar Stair-----------------  */}
                            <div className='absolute top-0 left-0 w-full h-full'>
                                <div className='flex w-full h-full'>
                                    <div className='NavStair w-1/5 h-full bg-black'></div>
                                    <div className='NavStair w-1/5 h-full bg-black'></div>
                                    <div className='NavStair w-1/5 h-full bg-black'></div>
                                    <div className='NavStair w-1/5 h-full bg-black'></div>
                                    <div className='NavStair w-1/5 h-full bg-black'></div>
                                    <div className='NavStair w-1/5 h-full bg-black'></div>
                                </div>
                            </div>
                            {/*------------- NavBar Stair-----------------  */}

                            {/*------------- NavBar Content-----------------  */}
                            <div ref={NavContent} className='relative w-full h-full'>
                                <NavMarqueeAnimation toggleNavbar={toggleNavbar} />
                            </div>
                            {/*------------- NavBar Content-----------------  */}
                        </div>
                    )
                }
            </div>
        </header>
    )
}

export default Header