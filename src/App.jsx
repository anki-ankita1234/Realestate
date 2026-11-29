
import React from 'react'

import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import User_Layout from './Layout/User_L/User_Layout'
import Home from './Components/User/Home'
import About from './Components/User/About'
import Contact from './Components/User/Contact'
import Login from './Components/User/Login'
import Properties from './Components/User/Properties'

import Admin_Layout from './Layout/Admin_L/Admin_Layout'
import Admin_Home from './Components/Admin/Admin_Home'
import Add_Category from './Components/Admin/Admin _pages/Add_Category'
import Manage_Category from './Components/Admin/Admin _pages/Manage_Category'
import Update_Category from './Components/Admin/Admin _pages/Update_Category'

const App = () => {
  return (
    <>
      <ToastContainer />

      <BrowserRouter>
        <Routes>

          {/* User Routes */}
          <Route path="/" element={<User_Layout />}>
            <Route index element={<Home />} />
            <Route path="properties" element={<Properties />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Login />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<Admin_Layout />}>
            <Route index element={<Admin_Home />} />
            <Route path="add-category" element={<Add_Category />} />
            <Route path="manage-category" element={<Manage_Category />} />
            <Route path="update-category/:id" element={<Update_Category />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
