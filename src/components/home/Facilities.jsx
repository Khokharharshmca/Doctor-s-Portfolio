import React from 'react'

const Facilities = () => {
  return (
    <div>
    <div className='px-10 sm:flex gap-16 pt-8 sm:pl-20 sm:p-18'>
      <div className='bg-[#E8E8E8] p-4 sm:p-8 rounded-[10px] sm:w-[110vw]'>
        <img src='public/Frame 26.png' className='m-[1.1vw] w-2/2 p-2 sm:w-[30vw] sm:p-1 sm:m-0'></img>
        <h1 className='font-bold sm:text-[22px] mt-2 sm:mt-5'>Newborn & Neonatal Care</h1>
        <p className='sm:mt-[20px] sm:text-[20px] text-[#5B8291] '>Comprehensive care for newborns, including premature babies and NICU-level support. Expert in neonatal resuscitation, ventilation, surfactant therapy, and management of high-risk newborn conditions.</p>
      </div>

      <div className='bg-[#E8E8E8] p-4 mt-2 sm:mt-0 sm:p-8 rounded-[10px] sm:'>
        <img src='public/Frame 26 (1).png' className='p-2 w-[60vw] m-[1.3vw] sm:p-1 sm:w-[30vw] sm:m-0'></img>
        <h1 className='font-bold sm:text-[22px] mt-2 sm:mt-5'>General Pediatrics</h1>
        <p className='sm:mt-[20px] sm:text-[20px] text-[#5B8291]'>Complete medical care for infants, children, and adolescents—covering infections, allergies, nutrition, growth, development, vaccinations, and long-term pediatric health.</p>
      </div>

      <div className='bg-[#E8E8E8] p-4 sm:p-8 rounded-[10px] sm:w-[110vw] mt-2 '>
        <img src='public/Frame 26 (2).png' className='m-[1.1vw] p-2 w-[60vw] sm:w-[30vw] sm:p-1 sm:m-0'></img>
        <h1 className='font-bold sm:text-[22px] mt-2 sm:mt-5  '>Pediatric Intensive Care</h1>
        <p className='sm:mt-[20px] sm:text-[20px] text-[#5B8291]'>Advanced management of critically ill children, including respiratory failure, sepsis, trauma, and complex emergencies. Skilled in mechanical ventilation, PICU protocols, and multidisciplinary pediatric critical care.</p>
      </div>
      
    </div>
    <div className='text-center'>
    <button className='mt-2 sm:mt-0 sm:w-[150px] bg-[#364F59] p-2 text-[#6591a3]  rounded-[6px]'>READ MORE</button>
    </div>
    </div>
  )
}

export default Facilities
