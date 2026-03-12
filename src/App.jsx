import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './app/about/About'
import Contact from './app/contact/Contact'
import Home from './app/home/Home'
import Service from './app/service/Service'
import Layout from './components/Layout'
import Navbar from './components/global/Navbar'

const App = () => {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          path:"/service",
          element:<Service/>
        },
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
