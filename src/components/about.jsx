import React from 'react'
// net#supreet404
function about() {
  return (
    <div data-scroll  data-scroll-speed=".001" className='w-full py-20 bg-ochigreenl rounded-tl-[20px] rounded-tr-[20px] '>
        <h1 className=' px-20 text-ochiblack font-[neue] text-[4vw] leading-[4vw]'>Ochi is a strategic partner for fast-growing tech businesses that need to raise funds, sell products, explain complex ideas, and hire great people.
        </h1>
        

        <div className="text-ochiblack font-[neue] border-t-[1px]  border-[#a1b562] mt-[110px] flex justify-between px-20 py-6">
            
                <p className=' w-[15vw] text-md leading-none py-[6px] mr-[15vw]'>
                    What you can expect:
                </p>

                <div className="about2 w-[20.3vw] text-[16px] py-[6px] ">
                <p>
                    We create tailored presentations to help you persuade your colleagues, clients, or investors. Whether its live or digital, delivered for one or a hundred people.
                </p>
                <p className=' mt-[4vh] '>
                We believe the mix of strategy and design (with a bit of coffee) is what makes your message clear, convincing, and captivating.                </p>
                </div>
                <div className="links flex flex-col mt-24 mr-[10vw]">

                    <h3 className='mb-[10px]'>S:</h3>
                    <a className='underline'>Instatthththtgram</a>
                    <a className='underline'>Facebook</a>
                    <a className='underline'>Snapchat</a>
                    <a className='underline'>Behance</a>

                </div>    

             
        </div>
        <div className="w-full flex gap-5 px-20 border-t-[1px] font-[neue] border-[#a1b562] pt-6 mt-20">
            <div className="w-1/2">
                <h1 className='text-5xl'>Our approach:</h1>
                <button className='flex uppercase px-8  py-4 bg-zinc-900 mt-6 items-center gap-10 rounded-full text-white'>Read more
                    <div className="w-2 h-2 bg-zinc-100 rounded-full"></div>
                </button>
            </div>
            <div className="w-[50vw] h-[70vh] rounded-[10px] bg-center bg-[url('assets/persons.jpg')]"></div>
        </div>
    </div>
  )
}

export default about                            