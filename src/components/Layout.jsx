import React from 'react'
import Navbar from './global/Navbar'
import { Outlet } from 'react-router-dom'
import Findclinic from './global/Findclinic'
import Aboutus from './global/Aboutus'
import Scheduleappointment from './global/Scheduleappointment'
import Footer from './global/Footer'

const Layout = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Findclinic />
      <Aboutus />
      <Scheduleappointment />
      <Footer />
     
    </div>
  )
}

export default Layout
