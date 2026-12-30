import React from 'react'
import Marquee from "react-fast-marquee";
import { motion } from "framer-motion"
function marque() {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.01" className='w-full py-20 bg-ochigreen rounded-tl-[20px] rounded-tr-[20px] overflow-hidden'>
      <div className=" text border-t border-b border-[#4C827B] flex overflow-hidden whitespace-nowrap ">
      {/* <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear", repeat:Infinity, duration:10}} 
        className='text-[28vw] -mt-[6vw] -mb-[3vw] leading-none font-[fgt] pr-16  text-white'>
          WE ARE OCHI 
      </motion.h1>
       <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear", repeat:Infinity, duration:10}} 
       className='text-[28vw] -mt-[6vw] -mb-[3vw] leading-none font-[fgt] pr-16  text-white'>WE ARE OCHI </motion.h1> */}
      
      <Marquee speed={150} className='-mt-[6vw] -mb-[3vw] overflow-hidden'>
      <h1 className='text-[28vw]  font-[fgt] leading-none pr-16  text-white'>WE ARE OCHI </h1>
      <h1 className='text-[28vw] font-[fgt] leading-none pr-16  text-white'>WE ARE OCHI </h1>
      </Marquee>
</div>
    </div>
  )
}

export default marque