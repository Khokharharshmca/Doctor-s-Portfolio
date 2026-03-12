import React from 'react'

const Scheduleappointment = () => {
  return (
    <div className='bg-[#1F1F1F] text-[5vw] px-8 sm:text-[20px] sm:text-center sm:px-90 '>
      <h1 className='text-[#5B8291] text-[8vw] font-bold ml-12 sm:ml-0 sm:text-[25px]'>Scheduled An Appointment</h1>
      <div className='sm:flex gap-2 ml-8 sm:justify-between pt-8 sm:ml-0'>
      <input type='text' placeholder='First Name' className='bg-white text-black text-center'></input>
       <input type='text' placeholder='Last Name' className='mt-2 bg-white text-black text-center sm:mt-0'></input></div>
       <div className='sm:flex gap-2 sm:justify-between pt-8 ml-8 sm:ml-0'>
        <input type='text' placeholder='Phone Number' className='bg-white text-black text-center'></input>
         <input type='text' placeholder='Email' className='mt-2 bg-white text-black text-center sm:mt-0'></input>
       </div>
       
       <button className='text-[#5B8291] mb-2 bg-[#2E424D] ml-[25vw] sm:ml-[1vw] font-bold sm:px-6 py-1 mt-4 sm:mt-16 sm:py-3 sm:px-24'>Submit  → </button>
    </div>
  )
}

export default Scheduleappointment
