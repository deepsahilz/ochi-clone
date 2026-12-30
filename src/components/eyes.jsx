import React, { useEffect, useState } from 'react'

function eyes() {
    const[rotate, setRotate] =useState(0);
    
    useEffect(()=>{
        window.addEventListener("mousemove",(e)=>{
            let mousx =e.clientX;
            let mousy =e.clientY;
            let deltax = mousx - window.innerWidth/2;
            let deltay = mousy - window.innerHeight/2;
            var angle = Math.atan2(deltay,deltax) *(180/Math.PI);
            setRotate(angle-180);
        })
    })
  return (
    <div className='eyes w-full h-screen overflow-hidden'>
        <div data-scroll data-scroll-speed="-.5" className=" relative w-full h-full bg-cover bg-center bg-[url('assets\eye_bg.jpg')]">
            <div  className="absolute  flex gap-10 top-1/2 left-1/2  -translate-x-[50%] -translate-y-[50%]">
                
                <div className=" flex items-center justify-center w-[15vw] h-[15vw] rounded-full bg-zinc-100">
                    <div className="  relative w-2/3 h-2/3 rounded-full bg-zinc-900">
                        <h2 className='font-[neue] text-white  flex mt-14 justify-center  '>PLAY</h2>
                        <div style ={{transform:`translate(-50%,-50%) rotate(${rotate}deg)`}}className="line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-10 ">
                            <div className="w-10 h-10 rounded-full bg-zinc-100"></div>
                        </div>
                    </div>
                </div>
                <div className=" flex items-center justify-center w-[15vw] h-[15vw] rounded-full bg-zinc-100">
                <div className="  relative w-2/3 h-2/3 rounded-full bg-zinc-900">
                <h2 className='font-["neue_montreal"] text-white  flex mt-14 justify-center  '>PLAY</h2>
                    <div style ={{transform:`translate(-50%,-50%) rotate(${rotate}deg)`}}className="line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-10 ">
                        <div className="w-10 h-10 rounded-full bg-zinc-100"></div>
                    </div>
                </div>
            
            </div>
            </div>
        </div>
    </div>
  )
}

export default eyes