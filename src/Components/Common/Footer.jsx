import React from 'react'
import { FaLongArrowAltUp } from 'react-icons/fa';
import { TfiWorld } from 'react-icons/tfi'
import { NavLink } from 'react-router-dom';

const Footer = () => {
    const GoMoveToTop = () => {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" })
    };

    return (
        <div>
            <div className='flex flex-col xs:gap-y-24 md:gap-y-32 lg:gap-y-44 xl:gap-y-52 xs:px-1 sm:px-3 lg:px-7 py-6 w-full h-auto text-white bg-black overflow-hidden'>
                <div className='flex items-center justify-between xs:flex-col md:flex-row gap-y-5 w-full h-auto'>
                    <div className='flex items-center justify-center xs:gap-x-3 md:gap-x-2 w-fit h-auto xs:text-[1.76em] md:text-[2.2em] lg:text-[2.6em] xl:text-[2.4em] uppercase tracking-[0.5px] font-[font2] '>
                        {['fb', 'ig', 'in', 'be'].map((val, idex) => {
                            return <p key={idex} className='flex items-center justify-center pt-1 xs:w-[54px] xs:h-[46px] md:w-[60px] md:h-[50px] lg:w-[70px] lg:h-[56px] xl:w-[64px] xl:h-[50px] border-2 xs:rounded-2xl md:rounded-2xl cursor-pointer hover:text-[#D3FD50] hover:border-[#D3FD50]'>{val}</p>
                        })}
                    </div>
                    <NavLink to={"/Contact"}>
                        <div className='xs:px-6 md:px-5 xl:px-4 xs:h-[50px] md:h-[64px] lg:h-[80px] xl:h-[74px] xs:text-[2.2em] md:text-[2.7em] lg:text-[3.4em] xl:text-[3.2em] font-[font2] uppercase border-2 rounded-full cursor-pointer hover:text-[#D3FD50] hover:border-[#D3FD50]'>
                            contact
                        </div>
                    </NavLink>
                </div>
                <div className='flex items-center justify-between xs:flex-col lg:flex-row xs:gap-y-6 w-full text-[1em] uppercase font-[font2]'>
                    <div className='flex items-center xs:justify-center lg:justify-start xl:justify-center w-full h-auto'>
                        <div className='flex items-center gap-x-2 w-fit hover:text-[#D3FD50]'>
                            <TfiWorld />
                            <p>MONTREAL_</p>
                        </div>
                    </div>
                    <div className='flex xs:flex-wrap lg:flex-nowrap items-center justify-center gap-x-4 gap-y-2 w-full h-auto text-[12.5px]'>
                        {['Privacy Policy', 'Privacy Notice', 'Ethics Report', 'CONSENT CHOICES'].map((val, idex) => {
                            return <p key={idex} className='text-nowrap cursor-pointer hover:text-[#D3FD50]'>{val}</p>
                        })}
                    </div>
                    <div className='flex items-center xs:justify-center lg:justify-end xl:justify-center xs:pt-2 lg:pt-0 w-full h-auto'>
                        <div onClick={GoMoveToTop} className='flex items-center justify-center gap-x-3 cursor-pointer hover:text-[#D3FD50]'>
                            <p>Back To Top</p>
                            <div onClick={GoMoveToTop} className='flex items-center justify-center w-[32px] h-[32px] text-lg cursor-pointer text-black bg-white rounded-full animate-bounce'>
                                <FaLongArrowAltUp />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer