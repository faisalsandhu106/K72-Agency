import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React from 'react'

const TeamIntroducList = [
  {
    id: '1',
    Name: 'Camille Brière',
    field: 'Copywriter',
    img: 'pic/Carl_480x640.jpg',
  },
  {
    id: '2',
    Name: 'Claire Robert',
    field: 'Account Manager',
    img: 'pic/CAMILLE_480X640_2.jpg',
  },
  {
    id: '3',
    Name: 'Pierre-Luc Paiement',
    field: 'EVP & Managing Director',
    img: 'pic/MAXIME_480X640_2.jpg',
  },
  {
    id: '4',
    Name: 'Mélanie Laviolette',
    field: 'Art Director',
    img: 'pic/ChantalG_480x640.jpg',
  },
  {
    id: '5',
    Name: 'Michèle Riendeau',
    field: 'Director of Strategy',
    img: 'pic/Claire_480x640.jpg',
  },
  {
    id: '6',
    Name: 'Meggie Lavoie',
    field: 'Account Director',
    img: 'pic/HugoJoseph_480x640.jpg',
  },
  {
    id: '7',
    Name: 'Alex Sauvageau',
    field: 'Art Director',
    img: 'pic/Lawrence_480x640.jpg',
  },
  {
    id: '8',
    Name: 'Béatrice Roussin',
    field: 'Strategist',
    img: 'pic/MEGGIE_480X640_2.jpg',
  },
  {
    id: '9',
    Name: 'Lou Gravel-Jean',
    field: 'Account Manager',
    img: 'pic/MEL_480X640.jpg',
  },
  {
    id: '10',
    Name: 'Olivier Roeyaerts',
    field: 'Planificateur stratégique principal',
    img: 'pic/Michele_480X640.jpg',
  },
  {
    id: '11',
    Name: 'Hélène Conti',
    field: 'Account Manager',
    img: 'pic/MyleneS_480x640.jpg',
  },
  {
    id: '12',
    Name: 'Lawrence Meunier',
    field: 'Account Coordinator',
    img: 'pic/PLP2_640x960.jpg',
  },
  {
    id: '13',
    Name: 'Isabelle Beauchemin',
    field: 'Senior Director',
    img: 'pic/Olivier_480x640.jpg',
  },
  {
    id: '14',
    Name: 'Hugo Joseph',
    field: 'Associate Creative Director',
    img: 'pic/SophieA_480x640.jpg',
  },
  {
    id: '15',
    Name: 'Olivier Duclos',
    field: 'Graphic Designer',
    img: 'pic/joel_480X640_3.jpg',
  },
]

const TeamIntroduction = () => {
  gsap.registerPlugin(ScrollTrigger)

  useGSAP(() => {
    gsap.to('.TeamIntroduction', {
      backgroundColor: 'black',
      scrollTrigger: {
        trigger: '.TeamIntroduction',
        // markers: true,
        start: 'top 120%',
        end: 'top 0%',
        scrub: true,
      }
    })

  })

  useGSAP(() => {
    gsap.to('.pics', {
      scrollTrigger: {
        trigger: '.pics',
        // markers: true,
        start: 'top 15%',
        end: 'bottom 15%',
        scrub: true,
        pin: true
      }
    })
  })

  return (
    <div>
      {/* ----------------Colum No 1---------------- */}
      <div className='TeamIntroduction flex items-center justify-center xs:py-20 md:py-28 w-full min-h-screen bg-white overflow-hidden'>
        <div className='flex flex-col gap-y-5 w-full h-auto text-[8vw] font-[font2] text-[#D3FD50] overflow-hidden'>
          <div className='pics relative z-[1] flex items-center justify-center gap-y-16 w-full h-auto'>
            <img className='static z-[2] xs:w-[60%] md:w-[40%] lg:w-[45%] xl:w-[30%] object-cover rounded-xl' src="pic/HugoJoseph_480x640.jpg" alt="TeamMate_Pic" />
            <div className='absolute top-0 left-0 flex flex-col justify-start py-5 w-full h-full text-nowrap'>
              <div className='marqueeAnimatonleft flex items-center justify-around w-full h-auto'>
                <p> PERREAULT </p>
                <p> PERREAULT </p>
              </div>
              <div className='marqueeAnimationRight static z-[2] flex items-center gap-x-10 w-full h-auto'>
                <p> PERREAULT </p>
                <p className='text-[3vw] font-[font1]'> Account Manager </p>
              </div>
            </div>
          </div>
          <div className='relative z-[2] flex items-center justify-center gap-y-16 w-full h-auto bg-black'>
            <img className='static z-[4] xs:w-[60%] md:w-[40%] lg:w-[45%] xl:w-[30%] object-cover rounded-xl' src="pic/MEL_480X640.jpg" alt="TeamMate_Pic" />
            <div className='absolute top-0 left-0 flex flex-col justify-end py-5 w-full h-full text-nowrap'>
              <div className='marqueeAnimatonleft flex items-center gap-x-16 w-full h-auto'>
                <p> PERREAULT </p>
                <p> PERREAULT </p>
              </div>
              <div className='marqueeAnimationRight static z-[4] flex items-center gap-x-10 w-full h-auto'>
                <p> AUGER </p>
                <p className='text-[3vw] font-[font1]'> Account Executive </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ----------------Colum No 2---------------- */}
      <div className='py-16 w-full h-auto text-white bg-black overflow-hidden'>
        <div className='flex flex-col gap-y-0 w-full h-full border-b-2'>
          {
            TeamIntroducList.map((val, id) => {
              return (
                <div key={id} className='isPic relative z-[1] group hover:text-black transition-all flex xs:flex-col md:flex-row items-start justify-between gap-y-3 xs:px-2 md:px-4 xs:py-3 md:py-2 w-full h-auto border-t-2 cursor-pointer'>
                  <h1 className='xs:text-[1.05em] md:text-[1.05em] lg:text-[1.12em] font-[font2]'>
                    {val.field}
                  </h1>
                  <div className='setIsPic transition-all xs:pl-[30%] md:pl-[0%]'>
                    <img className='w-[150px] h-[200px] rounded-xl object-cover' src={val.img} alt="TeamMate_Picture" />
                  </div>
                  <div className='flex xs:text-[1.75em] md:text-[2em] lg:text-[2.5em] font-[font2] uppercase'>
                    {val.Name}
                  </div>

                  {/*---------------Input OverLayout---------------*/}
                  <div className='absolute top-0 left-0 z-[-1] group-hover:h-full w-full h-0 duration-[0.25s] ease-in-out bg-[#D3FD50]'></div>
                  {/*---------------Input OverLayout---------------*/}
                </div>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default TeamIntroduction