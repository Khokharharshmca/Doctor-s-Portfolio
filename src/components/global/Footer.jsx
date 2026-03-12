import React from 'react'
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";

const Footer = () => {
  return (
    <div className='bg-[#0E0E0E] text-white sm:flex gap-4 sm:gap-20 p-4'>
        <div>
      <p className='sm:pl-24'>© 2023 Dr.Gaurav Jadon. All rights reserved.</p>
      </div>


      <div className=''>
      <h1>Privacy</h1>
      </div>

      <div className=''>
      <h1>Terms</h1>
      </div>

      <div className=''>
        <h1>Sitemap</h1>
      </div> 

      <div className='mt-2 flex gap-2 sm:gap-4  text-2xl sm:mt-0'>
       <CiFacebook />
       <FaInstagram />
       <CiTwitter />
      </div>


      
    </div>
  )
}

export default Footer
