import React from 'react'
import card3 from '../assets/card3.png';
import card1 from '../assets/ochi_green.svg';
import card2 from '../assets/clutch.svg';

function cards() {
  return (
    <>
    <div className='w-full h-screen bg-ochiwhite flex items-center px-20 gap-5 font-[neue]'>
      <div className="cardcontainer  h-[70vh] w-1/2">
        <div className="card  relative rounded-xl  w-full h-full bg-ochigreen flex items-center justify-center">
          {/* <img className="w-1/4" src='src/assets/ochi_green.svg'></img> */}
          <img className="w-1/4" src={card1} alt=""></img>

          <button className='border-ochigreenl text-ochigreenl border-[1px] rounded-full py-[2px] px-2 absolute left-8 bottom-8'>&copy;2019-2020</button>
        </div>
      </div>
      <div className="cardcontainer text-white gap-5 h-[70vh] w-1/2 flex " >
        <div className="card relative flex items-center justify-center rounded-xl w-1/2 h-full bg-ochiblack">
        <img className='w-1/2' src={card2}></img>
          <button className=' border-[1px] rounded-full px-2 py-[2px] absolute left-8 bottom-8 text-sm'>RATING 5.0 ON CLUTCH</button>
      </div>
        <div className="card relative flex items-center justify-center rounded-xl w-1/2 h-full bg-ochiblack">
        <img className='w-1/3' src={card3}></img>
          <button className=' border-[1px] text-sm rounded-full px-2 py-[2px] absolute left-8 bottom-8'>BUSINESS BOOTCAMP ALUMNI</button>
        </div>
      </div>
    </div>
    {/* <h1 className='bg-red-500 text-[13vw] leading-none '>Dummy text</h1> */}
    </>
  )
}

export default cards