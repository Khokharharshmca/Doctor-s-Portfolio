import React, { useEffect, useState } from 'react'
import { FaXmark } from 'react-icons/fa6'
import { FaBars } from 'react-icons/fa6'
import { NavLink } from 'react-router-dom'


const Navbar = () => {
  let [isOpen, SetisOpen] = useState(false)

  useEffect(() =>{
  function HandleResize() {
    if(window.innerWidth > 320){
      SetisOpen(false);
    }
  }
  window.addEventListener("resize", HandleResize);
  return ()=> window.removeEventListener("resize", HandleResize)
  }, [] );

  
  const handleToggle=()=>{
    SetisOpen(!isOpen)
  }
  return (
    <div>
      <nav className='relative'>
     <div className='flex justify-between p-5'>
      <div className=''>
        <img src='public/Group 1.png' className='w-[20vw]'></img>
      </div>
      <div className=' hidden sm:flex'>
        <button className='bg-green-950 mr-[20px] px-[10px] py-[5px] rounded-[10px]'><NavLink to={'/'} className=' text-green-900'>Home</NavLink></button>
        <button><NavLink to={'/about'} className='mr-[20px] text-green-900'>About</NavLink></button>
        <button><NavLink to={'/service'} className='mr-[20px] text-green-900'>Service</NavLink></button>
        <button><NavLink to={'/contact'} className='mr-[20px] text-green-900'>Contact</NavLink></button>
      </div>
      <button onClick={handleToggle} className='md:hidden'>
        {(isOpen)?<FaXmark />:<FaBars />}
      </button>
    </div>
    {
      isOpen && (
    <div className='fixed top-10 left-54 z-50  flex flex-col sm:hidden sm:ml-40 m-3 gap-3 bg-white p-5 animate-bounce  [animation-duration:0.5s] [animation-iteration-count:0.5]'>
        <button><NavLink to={'/'} className='text-black'>Home</NavLink></button>
        <button><NavLink to={'/about'} className='text-black'>About</NavLink></button>
        <button><NavLink to={'/service'} className=' text-black'>Service</NavLink></button>
        <button><NavLink to={'/contact'} className=' text-black'>Contact</NavLink></button>
    </div>
      )
}
    </nav>
    </div>
  )
}

export default Navbar
