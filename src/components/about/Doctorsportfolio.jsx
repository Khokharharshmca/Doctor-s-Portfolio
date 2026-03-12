import React from 'react'

const Doctorsportfolio = () => {
  return (
    <div className='bg-[#111827] sm:flex p-[2vw] sm:p-10'>
      <div className='p-4 sm:p-14'>
        <h1 className='text-[#98DAD9]  sm:w-1/2'>Hello, Welcome</h1>
        <h1 className='text-white pt-6 text-3xl font-bold'>I m Dr. Gaurav Jadon</h1>
        <p className='text-[#6B7280] pt-4'>Expert in Pediatrics, Neonatology, and Pediatric Intensive Care - committed to safe and evidence based child healthcare.</p>
        <button className='bg-[#98DAD9] mt-4 px-6 py-1.5 rounded-[5px]'>Contact</button>
      </div>


      <div className='w-[70vw] ml-[12vw] sm:ml-0 sm:w-[40vw]'>
        <img src='public/Rectangle 1037.png' className='sm:h-80'></img>
      </div>
    </div>
  )
}

export default Doctorsportfolio
