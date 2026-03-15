import React from 'react'
import { TfiWorld } from 'react-icons/tfi'
import { NavLink } from 'react-router-dom'

const NavBarMarqeeAnimation = [
    {
        id: "4",
        img: "/pic/ier.com-16107673482102220.gif",
        title: 'Home',
        marqueeText: 'see everything',
        url: '/',
        delay: '0.5',
    },
    {
        id: "1",
        img: "/pic/PJC_SiteK72_Thumbnail_640x290.jpg",
        title: 'Work',
        marqueeText: 'read articles',
        url: '/Projects',
        delay: '0.7',
    },
    {
        id: "2",
        img: "/pic/Claire_640X290.jpg",
        title: 'Agency',
        marqueeText: 'know us',
        url: '/Agency',
        delay: '0.9',
    },
    {
        id: "3",
        img: "/pic/PLP_640x280.jpg",
        title: 'Contact',
        marqueeText: 'send us a fax',
        url: '/Contact',
        delay: '1.1',
    },

]

const NavMarqueeAnimation = ({ toggleNavbar }) => {

    return (
        <div className='flex flex-col justify-between items-center w-full h-full'>
            {/*----------------Free Div------------------- */}
            <div className='w-full h-auto py-5'>
            </div>
            {/*----------------Free Div--------------------*/}

            {/*---------------NavBar Main------------------ */}
            <div className='w-full h-auto'>
                {
                    NavBarMarqeeAnimation.map((val, index) => {
                        return (
                            <div key={index} className='relative w-full h-auto xs:text-[4em] md:text-[5.2em] lg:text-[6em] xl:text-[6em] uppercase font-[font2]'>
                                <div className='group flex items-center justify-center pt-2 w-full xs:h-20 md:h-24 lg:h-28 xl:h-24 border-y-[1px] cursor-pointer'>
                                    {val.title}

                                    {/*-------------- Marquee Effect---------------- */}
                                    <NavLink onClick={toggleNavbar} to={val.url} id='marqueeAnimation' className='hidden group-hover:inline-flex absolute top-0 flex items-center justify-center whitespace-nowrap w-full h-full'>
                                        <div className='flex items-center justify-center gap-x-5 w-[1000vw] h-full bg-[#D3FD50]'>
                                            {val.marqueeText}
                                            <img className='w-40 h-[80%] object-cover rounded-full' src={val.img} alt="Nav-Marquee-Image" />
                                            {val.marqueeText}
                                            <img className='w-40 h-[80%] object-cover rounded-full' src={val.img} alt="Nav-Marquee-Image" />
                                            {val.marqueeText}
                                            <img className='w-40 h-[80%] object-cover rounded-full' src={val.img} alt="Nav-Marquee-Image" />
                                            {val.marqueeText}
                                            <img className='w-40 h-[80%] object-cover rounded-full' src={val.img} alt="Nav-Marquee-Image" />
                                            {val.marqueeText}
                                            <img className='w-40 h-[80%] object-cover rounded-full' src={val.img} alt="Nav-Marquee-Image" />
                                            {val.marqueeText}
                                            <img className='w-40 h-[80%] object-cover rounded-full' src={val.img} alt="Nav-Marquee-Image" />
                                            {val.marqueeText}
                                            <img className='w-40 h-[80%] object-cover rounded-full' src={val.img} alt="Nav-Marquee-Image" />
                                            {val.marqueeText}
                                            <img className='w-40 h-[80%] object-cover rounded-full' src={val.img} alt="Nav-Marquee-Image" />
                                            {val.marqueeText}
                                            <img className='w-40 h-[80%] object-cover rounded-full' src={val.img} alt="Nav-Marquee-Image" />
                                        </div>
                                    </NavLink>
                                    {/*-------------- Marquee Effect---------------- */}
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            {/*---------------NavBar Main------------------ */}

            {/*--------------NavBar Bottom----------------- */}
            <div className='flex items-center justify-between xs:flex-col xs:gap-y-3 md:flex-row px-4 xs:mb-10 lg:mb-5 xl:pb-0 w-full'>
                <div className='flexmd:gap-x-10 lg:gap-x-14 xl:gap-x-16 gap-y-4 w-full h-auto'>
                    <div className='flex items-center gap-x-2 w-fit hover:text-[#D3FD50]'>
                        <TfiWorld />
                        <p>MONTREAL_</p>
                    </div>
                </div>
                <div className='flex xs:flex-wrap lg:flex-nowrap items-center justify-between gap-x-2 gap-y-1 w-full h-auto text-[12px] uppercase font-[font1] '>
                    {['Privacy Policy', 'Privacy Notice', 'Ethics Report', 'CONSENT CHOICES'].map((val, idex) => {
                        return <p key={idex} className='text-nowrap cursor-pointer hover:text-[#D3FD50]'>{val}</p>
                    })}
                </div>
                <div className='flex items-center xs:justify-start md:justify-end gap-x-2 xs:pt-3 sm:pt-0 w-full h-auto text-[1.8em] uppercase tracking-[0.5px] font-[font2] '>
                    {['fb', 'ig', 'in', 'be'].map((val, idex) => {
                        return <p key={idex} className='flex items-center justify-center pt-1 w-[50px] h-[40px] border-2 rounded-2xl cursor-pointer hover:text-[#D3FD50] hover:border-[#D3FD50]'>{val}</p>
                    })}
                </div>
            </div>
            {/*--------------NavBar Bottom----------------- */}
        </div>
    )
}

export default NavMarqueeAnimation