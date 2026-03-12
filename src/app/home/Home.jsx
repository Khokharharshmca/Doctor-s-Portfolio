import React from 'react'
import Doctorsportfolio from '../../components/home/Doctorsportfolio'
import Details from '../../components/home/Details'
import Doctor from '../../components/home/Doctor'
import Experience from '../../components/home/Experience'
import Experience2 from '../../components/home/Experience2'
import Areaexpertise from '../../components/home/Areaexpertise'
import Emergency from '../../components/home/Emergency'
import Whychoose from '../../components/home/Whychoose'
import Facilities from '../../components/home/Facilities'
import Medicines from '../../components/home/Medicines'
import Aboutdr from '../../components/home/Aboutdr'
import Locate from '../../components/home/Locate'
import { FaFacebookF } from "react-icons/fa";

const Home = () => {
  return (
    <div>
      <Doctorsportfolio />
      <Details />
      <Doctor />
      <Experience />
      <Experience2 />
      <Areaexpertise />
      <Emergency />
      <Whychoose />
      <Facilities />
      <Medicines />
      <Aboutdr />
      <Locate />
     
    </div>
  )
}

export default Home
