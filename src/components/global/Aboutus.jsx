import React from 'react'

const Aboutus = () => {
  return (
    <div className='bg-[#1F1F1F] p-8 sm:flex sm:p-20 gap-25'>
        <div className='text-[#5B8291] pt-2 sm:w-[33vw] sm:text-[20px] sm:pt-0'>
            <h1 className='font-bold text-[25px]'>About us</h1>
            <hr />
            <p className='mt-6'>Dr. Vivekananda is one of the best orthopaedic surgeons in Hyderabad rendering expert treatment in replacement surgeries, bone trauma diagnosis and holds in-depth knowledge in pathologies around knee & hip joint, treatment and concerned surgeries.</p>
            
        </div>


        <div className='text-[#5B8291] pt-2 sm:w-[33vw] sm:text-[20px] sm:pt-0'>
            <h1 className='font-bold text-[25px]'>Get in Touch</h1>
            <hr />
            <p className='flex mt-6'><img src='public/Group 7.png' className='h-8 mt-1'></img>Flat no 101, Madhura Heights, 1st floor, opposite Bank of Baroda, Rajeev Nagar, Hyderabad, Telangana - 500018.</p>
            <p className='flex mt-6'><img src='public/Group 9 (1).png'></img>dr.b.vivekananda@gmail.com</p>
            <p className='flex mt-6'><img src='public/Group 8 (2).png'></img>+91 9701757017</p>
        </div>


        <div className='text-[#5B8291] pt-2 sm:w-[33vw] sm:text-[20px] sm:pt-0'>
            <h1 className='font-bold text-[25px]'>Additional Link</h1>
            <hr />
            <ul type=">" className='mt-6'>
                <li className='pt-2'>• Core Clinic</li>
                <li className='pt-2'>• Service</li>
                <li className='pt-2'>• About</li>
                <li className='pt-2'>• Contact</li>
            </ul>
        </div>
    </div>
  )
}

export default Aboutus
