import React from 'react'

const Getintouch = () => {
  return (
    <div>
    <div className='px-5 sm:flex sm:pt-10 sm:px-10'>
      <div className='sm:w-1/2'>
        <h1 className='text-[30px] sm:text-[50px] font-bold'>Get in Touch</h1>
        <p className='mt-2'>Enim tempor eget phareta facilisis sed maecenas adipiscing. Eu leomolestie vel, ornare non id blandit netus.</p>
        <form>
        <input type='text' placeholder='Name *' className='border-2 border-black w-50 sm:w-118 mt-8 sm:py-3'></input>
        <input type='text' placeholder='Email *' className='border-2 border-black w-50 sm:w-118 mt-2 sm:mt-4 sm:py-3'></input>
        <input type='text' placeholder='Phone Number *' className='border-2 border-black w-50 mt-2 sm:w-118 sm:mt-4 sm:py-3'></input>
        <select className='border-2 border-black mt-2 w-50 sm:w-118 sm:mt-4 sm:py-3'>
            <option className=''>How did you find us?</option>
            <option>Google</option>
            <option>Facebook</option>
            <option>Instagram</option>
            <option>Friend</option>
        </select>
        <button className='bg-[#2E424D] px-20 sm:px-54 py-2 sm:py-3 mt-4 text-white'>SEND</button>
        </form>


        <div className='sm:flex mt-10 sm:mt-20  sm:gap-7'>
        <div className='flex gap-1.5'>
            <img src='public/call.png' className='h-7 w-7 mt-2'></img>
            <div>
                <h1>PHONE</h1>
                <p className='text-red-500'>03 5432 1234</p>
            </div>
        </div>

        <div className='flex gap-1.5'>
             <img src='public/msg.png' className='h-7 w-7 mt-2'></img>
             <div>
                <h1>FAX</h1>
                <p className='text-red-500'>03 5432 1234</p>
             </div>
        </div>

        <div className='flex gap-1.5'>
            <img src='public/oo.png' className='h-7 w-7 mt-2'></img>
            <div>
                <h1>EMAIL</h1>
                <p className='text-red-500'>info@marcc.com.au</p>
            </div>
        </div>
    </div>
      </div>


      <div className='mt-10 mb-10 sm:w-1/2 sm:mt-0 sm:mb-0'>
       <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d31279.68330195479!2d76.5576377316841!3d30.68477743445678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1772475333614!5m2!1sen!2sin" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" className='w-[87vw] sm:h-[50vw] mb-[5vw] sm:w-[45vw]'></iframe>
      </div>
    </div>







    
    </div>
  )
}

export default Getintouch
