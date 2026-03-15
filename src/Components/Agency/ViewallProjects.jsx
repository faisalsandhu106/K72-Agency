import React from 'react'

const ViewallProjects = () => {
    return (
        <div className='flex flex-col gap-y-2 w-full h-auto bg-black overflow-hidden'>
            {/* Section No 1 */}
            <div className='w-full xs:h-[400px] md:h-[580px] lg:h-[700px] xl:h-[100vh]'>
                <div data-scroll data-scroll-section data-scroll-speed="" className='relative group w-full h-full rounded-t-2xl overflow-hidden'>
                    <img className='w-full h-full object-cover group-hover:scale-110 transition-all ease-in-out duration-[0.6s]' src="pic/chalaxeur-thumbnail_img.jpg" alt="AllProject_Picture" />
                    <div className='absolute top-0 left-0 flex group flex-col items-center justify-between pt-14 w-full h-full text-white bg-[#00000038] hover:bg-[#00000062] duration-[0.2s]'>
                        <p className='xs:text-[1.2em] md:text-[1.4em] lg:text-[1.5em] xl:text-[1.44em] font-[font2] uppercase hover:underline hover:text-[#D3FD50] transition-all ease-in-out cursor-pointer'>
                            view all projects
                        </p>
                        <div className='flex flex-col items-center justify-center'>
                            <p className='xs:text-[1.4em] md:text-[1.5em] lg:text-[1.7em] xl:text-[1.45em] font-[font2] capitalize'>
                                lamajeure
                            </p>
                            <p className='xs:text-[3em] md:text-[3.4em] lg:text-[4.4em] xl:text-[4.2em] font-[font2] capitalize group-hover:underline cursor-pointer'>
                                lamajeure
                            </p>
                        </div>
                        <div></div>
                    </div>
                </div>
            </div>

            {/* Section No 1 */}
            <div className='w-full xs:h-[400px] md:h-[580px] lg:h-[700px] xl:h-[100vh]'>
                <div data-scroll data-scroll-section data-scroll-speed="" className='relative group w-full h-full rounded-t-2xl overflow-hidden'>
                    <img className='w-full h-full object-cover group-hover:scale-110 transition-all ease-in-out duration-[0.6s]' src="pic/crisis24_behance_1920X1200_cartes.jpg" alt="AllProject_Picture" />
                    <div className='absolute top-0 left-0 flex group flex-col items-center justify-center pt-14 w-full h-full text-white bg-[#00000038] hover:bg-[#00000062]'>
                        <div className='flex flex-col items-center justify-center'>
                            <p className='xs:text-[1.4em] md:text-[1.5em] lg:text-[1.7em] xl:text-[1.45em] font-[font2] capitalize'>
                                GardaWorld
                            </p>
                            <p className='xs:text-[3.5em] md:text-[3.8em] lg:text-[4.6em] xl:text-[4.2em] font-[font2] capitalize group-hover:underline cursor-pointer'>
                                crisis24
                            </p>
                        </div>
                        <div></div>
                    </div>
                </div>
            </div>

            {/* Section No 3 */}
            <div className='w-full h-auto xs:h-[400px] md:h-[580px] lg:h-[700px] xl:h-[100vh]'>
                <div data-scroll data-scroll-speed="" className='relative group w-full h-full rounded-t-2xl overflow-hidden'>
                    <img className='w-full h-full object-cover group-hover:scale-110 transition-all ease-in-out duration-[0.6s]' src="pic/Fruite_thumbnail_bbq.jpg" alt="AllProject_Picture" />
                    <div className='absolute top-0 left-0 flex group flex-col items-center justify-center pt-14 w-full h-full text-white bg-[#00000038] hover:bg-[#00000062]'>
                        <div className='flex flex-col items-center justify-center'>
                            <p className='xs:text-[1.4em] md:text-[1.5em] lg:text-[1.7em] xl:text-[1.45em] font-[font2] capitalize'>
                                lessonde
                            </p>
                            <p className='xs:text-[3.5em] md:text-[3.8em] lg:text-[4.6em] xl:text-[4.2em] font-[font2] capitalize group-hover:underline cursor-pointer'>
                                fruité
                            </p>
                        </div>
                        <div></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewallProjects