import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Layout from './Layout.jsx'
import Home from './Components/Home/Home.jsx'
import About from './Components/About/About.jsx'
import Contact from './Components/Contact/Contact.jsx'
import User from './Components/User/User.jsx'
import Explore from './Components/Explore/Explore.jsx'
import District from './Components/District/District.jsx'
// import Github from './Components/Github/Github.jsx'
import { createRoutesFromElements, RouterProvider } from 'react-router-dom'
import { createBrowserRouter } from 'react-router-dom'
// import { githubInfoLoader } from './Components/Github/Github.jsx'

import AdventureTourismBanner from './pages/Adventure-Tourism/Advanture.jsx'
import Eco from './pages/Eco-Tourism/Eco.jsx'
import Dams from './pages/Dams-Lakes/Dams.jsx'
import Religious from './pages/Religious-Tourism/Religious.jsx'
import HeritageTourism from './pages/Heritage-Tourism/Heritage.jsx'
import DistrictListPage from './Components/District/District.jsx'
import Spiritual from './pages/Spritual-Tourism/Spritual.jsx'
import Museum from './pages/Museum-other/Museum.jsx'
import Arts from './pages/Arts-Culture/Arts.jsx'
import Rural from './pages/Rural-Tourism/Rural.jsx'
import Login from './Components/Login/Login.jsx'
import Register from './Components/Login/Register.jsx'
import ForgotPassword from './Components/Login/Forgot.jsx'
import Blogs from './pages/Blog/Blog.jsx'
import FAQ from './pages/Faq/Faq.jsx'
import Support from './pages/Support/Support.jsx'
import Event from './pages/Event1/Event.jsx'
import Tours from './pages/Tour-Package/Tour.jsx'
import BokaroTourism from './District/Bokaro-Tourism/Bokaro.jsx'
import KodermaTourismPage from './District/Koderma-Tourism/Koderma.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: "",
        element: <Home />
      },
      {
        path: "about",
        element: <About />
      },
       {
        path: "contact",
        element: <Contact />
      },
        {
        path: "Explore",
        element: <Explore />
      },
       {
        
        path: "user/:userid",
        element: <User />
      },
       {
         path: 'adventure-tourism', 
         element: <AdventureTourismBanner /> 
        },
         {
         path: 'eco-tourism', 
         element: <Eco /> 
        },
         {
         path: 'Heritage-Tourism', 
         element: <HeritageTourism /> 
        },
        {
         path: 'dams-lakes', 
         element: <Dams /> 
        },
          {
         path: 'religious-tourism', 
         element: <Religious/> 
        },
        {
          path: 'spiritual-tourism',
          element:<Spiritual/>
        },
        {
          path: 'museum-other',
          element:<Museum/>
        },
         {
          path: 'art-culture',
          element:<Arts/>
        },
        {
          path: 'rural-tourism',
          element:<Rural/>
        },
        {
          path:"login",
          element:<Login/>

  
        },
        {
          path:"register",
          element:<Register/>
        },
        {
          path:"forgot-password",
          element:<ForgotPassword/>
        },
        {
          path:"blogs",
          element:<Blogs/>
        },
         {
          path:"faq",
          element:<FAQ/>
        },
         {
          path:"support",
          element:<Support/>
        },
        {
          path:"events",
          element:<Event/>
        },
          {
          path:"tours",
          element:<Tours/>
        },
    

      
      



      {
        path: "districts",
        element: <DistrictListPage />
      },

      //     {
      //     path:"bokaro",
      //     element:<BokaroTourism/>
      //   },

      {
  path: 'district',
  children: [
    {
      path: 'district',
      element: <DistrictListPage />
    },
    {
      path: 'bokaro',
      element: <BokaroTourism />
    },
    {
      path:'koderma',
      element:<KodermaTourismPage/>

    },
  ]
}
    ]
  }
])




createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} />
  </StrictMode>,
)
