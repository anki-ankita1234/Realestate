import React from 'react'
import { Outlet } from 'react-router-dom'

import Navbar from './User_Header'
import Footer from './User_Footer'

const User_Layout = () => {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* All User Pages */}
      <div className="user-content">
        <Outlet />
      </div>

      {/* Footer */}
      <Footer />
    </>
  )
}

export default User_Layout