import React from 'react'
import Header from './Components/Header/Header'
import Home from './Components/Home/Home'
import Footer from './Components/Footer/Footer'
import { Outlet } from 'react-router-dom'


function Layout() {
  return (
    <div className="bg-white">
        <Header />
        <Outlet />
        <Footer />
    </div>
   
   );
}

export default Layout
