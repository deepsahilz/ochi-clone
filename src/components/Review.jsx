import React from 'react'

function Review() {
  return (
    <div className='w-full h-screen bg-ochiwhite'>
        <div className="w-full px-20 border-b pb-8 border-[#B3B3B3]">
        <h1 className='text-[4vw] text-ochiblack font-[neue] tracking-tight'>Clients' reviews</h1>
      </div>

        <div className="text-ochiblack font-[neue]  flex justify-between px-20 py-6">
            
            <a href='#' className='underline w-[15vw] text-md '>Karman ventures</a>
            
            <div className="about2 text-[16px] flex flex-col gap-y-4">
                <div className='mb-10' >Services:</div>
                <a className=' bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>INVESTOR DECK</a>
                <a className='bg-transparent border border-zinc-700 rounded-[20px] px-3 py-1   '>SALES DECK</a>
            </div>

            <div className="parah flex flex-col w-[30vw] mr-[10vw]">

                <h3 className='mb-14'>Kreativ Kid</h3>
                <div className="bg-[url('assets\William.png')] bg-cover imbox mb-8 w-[18vh] h-[18vh] bg-ochiblack rounded-lg"></div>
                <p>They were transparent about the time and the stages of the project. The end product is high quality, and I feel confident about how they were handholding the client through the process. I feel like I can introduce them to someone who needs to put a sales deck together from scratch, and they would be able to handhold the client experience from 0 to 100 very effectively from story to design. 5/5</p>

            </div>    

            <div className='-ml-32'>READ</div>

         
    </div>
    <div className="bor border-b border-[#b3b3b3]"></div>
    </div>
  )
}

export default Review

