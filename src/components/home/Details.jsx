import React from 'react'

const Details = () => {
  return (
    <div className='pl-7 sm:flex gap-23 sm:pl-15 absolute top-150 sm:m-0'>
      <div className='w-[80vw] sm:h-[300px] sm:w-[320px] bg-[#364F59] text-white p-5 border-white border-2 shadow-lg shadow-black'>
          <h1>Clinic Location</h1>
          <p className='mt-[20px]'>NMC Speciality Hospital,Dubai AI Nahda 2,Dubai, UAE</p>
          <p className='mt-[20px]'>Providing comprehensive pediatric, neonatal & emergency care in a modern clinical environment.</p>
          <button className='mt-[20px] border-white border-2 p-2'>CONTACT US-</button>
      </div>



      <div className=' w-[80vw] sm:h-[300px] sm:w-[320px] bg-[#364F59] text-white p-5 border-2 border-white shadow-lg shadow-black'>
        <h1 className='w-[40%]'>Schedule an Appointment</h1>
        <p className='mt-[20px] mb-[20px]'>NMC Speciality Hospital, Dubai</p>
        <hr />
        <div className='flex justify-between mt-[20px] mb-[20px]'>
        <p>Mon - Sat</p>
        <div>5.30PM - 9.00PM</div>
      </div>
      <hr />
      <p className='mt-[20px]'>For consultations, vaccinations, newborn care & pediatricnfollow-ups.</p>
        </div>
        


      <div className='w-[80vw] sm:h-[300px] sm:w-[320px] bg-[#364F59] text-white p-5 border-2 border-white shadow-lg shadow-black'>
        <h1 className=''>Contact Details</h1>
        <p className='mt-[45px] w-[80%]'>For appointments and urgent queies:</p>
        <button className='border-2 border-white p-[10px] mt-[45px]'>📞 +971 50 587 0574</button>
      </div>
    </div>
  )
}

export default Details
