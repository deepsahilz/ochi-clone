import React from 'react'

function ready() {
  return (
    <div className="w-full h-100% bg-ochigreenl pb-24">
        <div className="textstructure px-20 pt-32">

        {["Ready","to start","the project?"].map((item,index)=>{
            return <div className="masker flex items-center justify-center">
                <h1 className="  text-ochiblack uppercase text-[16vw] leading-[12vw] font-[founders]">{item}</h1>
            </div>
            })}
            
        </div>

        <div className="flex flex-col justify-center items-center mt-12 left-[50px] font-[neue]">
            <button className=' flex items-center gap-8 bg-ochiblack text-white px-8 py-4 text-sm rounded-full'>START THE PROJECT
            <div className="w-2 h-2 bg-zinc-100 rounded-full"></div></button>
            <h4 className='jus py-2.5 '>OR</h4>
            <button className='flex items-center gap-8 border-[1px] border-ochiblack text-ochiblack px-8 py-4 text-sm rounded-full'>HELLO@OCHI.DESIGN
            <div className="w-2 h-2 bg-ochiblack rounded-full"></div></button>
        </div>
        </div>
  )
}

export default ready