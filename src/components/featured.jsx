import React from 'react'
import image1 from '../assets/f1.png';
import image2 from '../assets/f2.jpg';
import image3 from '../assets/f3.jpg';
import image4 from '../assets/f4.png';

function featured() {
  return (
    <div className='w-full py-20 bg-ochiwhite'>

      <div className="w-full px-20 border-b pb-10 border-[#B3B3B3]">
        <h1 className='text-[4vw] text-ochiblack font-[neue] tracking-tight'>Featured  projects</h1>
      </div>


        <div className="cards w-full flex flex-wrap gap-x-5 gap-y-10 mt-10 px-20"> 

        <div className="fullcard w-[42.5vw] ">

          <div className="title flex gap-2 items-center mb-4">
          <div className="dott bg-ochiblack w-3 h-3 rounded-full"></div>
          FYDE
          </div>

          <div className="cardcontainer relative  h-[75vh] ">
            <h1 className='text-ochigreenl absolute left-full z-[0] top-1/2 -translate-x-[5.3vw] -translate-y-1/2 text-9xl font-[founders]'>FYDE</h1>  
            <div className="card w-full h-full rounded-xl overflow-hidden ">
            {/* <div className='image w-full h-full bg-cover bg-[url("assets\f1.png")]'></div> */}
            <img className='w-full hidden h-full' src={image1}></img>

            </div>
          </div>

          <div className="tags text-[14px] mt-4 font-[neue] text-zinc-800 flex flex-wrap gap-2" >
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>AUDIT</a>
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>COPYWRITING</a>
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>SALES DECK</a>
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>SLIDES DESIGN</a>

          </div>
          </div>

          <div className="fullcard w-[42.5vw] ">
          <div className="title flex gap-2 items-center mb-4">
          <div className="dott bg-ochiblack w-3 h-3 rounded-full"></div>
          VISE
          </div>
          <div className="cardcontainer relative h-[75vh] ">
          <h1 className='text-ochigreenl absolute right-full z-[0] top-1/2 translate-x-[5.3vw] -translate-y-1/2 text-9xl font-[founders]'>VISE</h1>  
            <div className="card w-full h-full rounded-xl overflow-hidden ">
            {/* <div className='image w-full h-full bg-cover bg-[url("assets\f2.jpg")]'></div> */}
              <img className='w-full h-full' src={image2}></img>
            </div>
          </div>
          <div className="tags text-[14px] mt-4 font-[neue] text-zinc-800 flex flex-wrap gap-2" >
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>AGENCY</a>
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>COMPANY PRESENTATION</a>

          </div>
          </div>

          <div className="fullcard w-[42.5vw] ">

          <div className="title flex gap-2 items-center mb-4">
          <div className="dott bg-ochiblack w-3 h-3 rounded-full"></div>
          TRAWA
          </div>

          <div className="cardcontainer relative  h-[75vh] ">
            <h1 className='text-ochigreenl  absolute left-full z-[0] top-1/2 -translate-x-[5.3vw] -translate-y-1/2 text-9xl font-[founders]'>TRAWA</h1>  
            <div className="card w-full h-full rounded-xl overflow-hidden ">
              {/* <div className='image w-full h-full bg-cover bg-[url("assets\f3.jpg")]'></div> */}
              <img className='w-full h-full bg-cover' src={image3}></img>
            </div>
          </div>

          <div className="tags text-[14px] mt-4 font-[neue] text-zinc-800 flex flex-wrap gap-2" >
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>AUDIT</a>
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>COPYWRITING</a>
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>SALES DECK</a>
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>SLIDES DESIGN</a>

          </div>
          </div>

          <div className="fullcard w-[42.5vw] ">
          <div className="title flex gap-2 items-center mb-4">
          <div className="dott bg-ochiblack w-3 h-3 rounded-full"></div>
          PREMIUM BLEND
          </div>
          <div className="cardcontainer relative h-[75vh] ">
          <h1 className='text-ochigreenl absolute right-full z-[0] top-1/2 translate-x-[5.3vw] -translate-y-1/2 text-9xl font-[founders]'>PREMIUM</h1>  
            <div className="card w-full h-full rounded-xl overflow-hidden ">
              {/* <div className='image w-full h-full bg-cover bg-[url("assets\f4.png")]'></div> */}
              <img className='w-full h-full' src={image4}></img>

            </div>
          </div>
          <div className="tags text-[14px] mt-4 font-[neue] text-zinc-800 flex flex-wrap  gap-2" >
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>AGENCY</a>
            <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>COMPANY PRESENTATION</a>

          </div>
          </div>
        
        </div>
        <div className="buto flex justify-center mt-20">
          <button className='flex items-center gap-8 bg-ochiblack text-white px-8 py-4 text-sm rounded-full'>
            VIEW ALL CASE STUDIES
          <div className="w-2 h-2 bg-ochiwhite rounded-full"></div>
          </button>
          </div>
      

    </div>
  )
}

export default featured