import React from 'react'

const Doctor = () => {
  return (
    <div className='bg-[url("public/dd.png")] w-screen bg-cover bg-center p-4 sm:h-screen sm:flex sm:px-10 sm:py-16'>
      <div className='text-[#5B8291] font-bold text-4xl sm:w-[30%]'>
        <h1>DR.Gaurav Jadon MBBS, DCH, DNB Pediatrics, EBP (Europe)</h1>
      </div>


      <div className='sm:w-[70%] sm:ml-15 sm:text-[20px]'>
        <p>Dr. Gaurav Jadon is an experienced Consultant Pediatrician with 28 years of clinical practice across India, Kuwait, and the UAE. He specializes in General Pediatrics, Neonatology, and Pediatric Intensive Care, providing safe, compassionate, and evidence-based care for newborns, infants, and children.</p>
        <p className='pt-2'>Over the years, he has managed a wide range of pediatric and neonatal conditions, including premature newborn care, pediatric emergencies, and complex critical cases. His calm approach, strong clinical judgment, and commitment to medical excellence have earned the trust of families and colleagues alike.</p>
        <p className='pt-2'>Dr. Jadon is also actively involved in teaching, clinical audits, and international medical conferences, contributing to the advancement of pediatric healthcare. He currently serves at NMC Specialty Hospital, Dubai, where he continues to deliver high-quality child healthcare with a family-centered and empathetic approach.</p>
      </div>
    </div>
  )
}

export default Doctor
