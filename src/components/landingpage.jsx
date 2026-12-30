import { motion } from 'framer-motion';
import React from 'react';
import { FaLongArrowAltUp } from "react-icons/fa";

function landingpage() {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.3" className='w-full h-[40rem] bg-ochiwhite pt-[10px]'>
        <div className="textstruct mt-32 px-20">
            {[ "we create","eye-opening","presentations"].map((item,index)=>{
                return <div className="masker">
                    <div className='w-fit flex items-end '>
                        {index===1 && (
                        <motion.div 
                            initial={{width:0}} 
                            animate ={{width:"9vw"}}
                            transition={{ease:[0.76,0,0.24,1] ,duration:1}}   
                            className=' w-[9vw] h-[6vw]  overflow-hidden bg-green-500 rounded-md'>
                                {/* <img className='w-[25vh]' src='spotify_alt_macos_bigsur_icon_189704.png'></img> */}
                            </motion.div>)}
                            {/* font-["test_founders_grotesk_x"]  */}
                    <h1 className="  text-ochiblack hover:text-red-500 uppercase text-[9vw] leading-[7vw] font-[founders] ">{item}</h1>
                </div>
                </div>
            })}
            
        </div>
        <div className="text-zinc-600 font-[neue] border-t-[1px]  border-zinc-400 mt-[110px] flex justify-between items-center px-20 py-4">
            {["For public and private companies","From the first pitch to IPO"].map((item,index)=>
                <p className='text-md font-light tracking-light leading-none py-[6px]'>
                    {item}
                </p>
            )}
            <div className="start flex items-center gap-2 ">
                <div className=" px-3 py-1 border-[2px] border-zinc-500 rounded-full text-[15px] font-semibold">START THE PROJECT</div>
                <div className='w-8 h-8 flex items-center justify-center border-[2px] border-zinc-500 rounded-full'>
                <span className='rotate-[45deg]'>
                    <FaLongArrowAltUp />
                </span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default landingpage