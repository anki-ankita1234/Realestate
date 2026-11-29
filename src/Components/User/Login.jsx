
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DotLoader } from 'react-spinners'
import { toast } from 'react-toastify'
import UserServices from '../../services/UserServices'

const Login = () => {
  const nav = useNavigate()

  const [activeTab, setActiveTab] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [load, setLoad] = useState(false)

  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    contact: '',
    address: '',
    profile: ''
  })

  // LOGIN FUNCTION
  const handleForm = async (e) => {
    e.preventDefault()

    if (!email.trim() || !password) {
      toast.error('Please enter email and password')
      return
    }

    setLoad(true)

    try {
      const result = await UserServices.Login(email, password)

      if (Number(result) === 1) {
        toast.success('Admin Login Successfully')
        nav('/admin')
      } 
      else if (Number(result) === 2) {
        toast.success('User Login Successfully')
        nav('/')
      } 
      else {
        toast.error('Invalid user')
      }

    } catch (error) {
      console.error('Login Error:', error)
      toast.error(error.message || 'Login failed')
    } finally {
      setLoad(false)
    }
  }

  // REGISTER INPUT HANDLER
  const handleRegisterChange = (e) => {
    const { name, value } = e.target

    setRegisterData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  // REGISTER FUNCTION
  const handleRegister = async (e) => {
    e.preventDefault()

    if (
      !registerData.name.trim() ||
      !registerData.email.trim() ||
      !registerData.password ||
      !registerData.contact.trim() ||
      !registerData.address.trim()
    ) {
      toast.error('Please fill all required fields')
      return
    }

    if (registerData.password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }

    setLoad(true)

    try {
      const result = await UserServices.Register(registerData)

      if (Number(result) === 1) {
        toast.success('Registration Successfully')

        setEmail(registerData.email)
        setPassword('')
        setActiveTab('login')

        setRegisterData({
          name: '',
          email: '',
          password: '',
          contact: '',
          address: '',
          profile: ''
        })
      } else {
        toast.error('Registration failed')
      }

    } catch (error) {
      console.error('Register Error:', error)
      toast.error(error.message || 'Registration failed')
    } finally {
      setLoad(false)
    }
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-sm-10">

          <div className="card shadow p-4">

            <div className="text-center mb-4">
              <h2 className="fw-bold">Welcome</h2>
              <p className="text-muted">
                Login or create your account
              </p>
            </div>

            {/* LOGIN AND REGISTER TABS */}
            <ul className="nav nav-pills nav-justified mb-4">

              <li className="nav-item">
                <button
                  type="button"
                  className={`nav-link w-100 ${
                    activeTab === 'login' ? 'active' : ''
                  }`}
                  onClick={() => setActiveTab('login')}
                >
                  Login
                </button>
              </li>

              <li className="nav-item">
                <button
                  type="button"
                  className={`nav-link w-100 ${
                    activeTab === 'register' ? 'active' : ''
                  }`}
                  onClick={() => setActiveTab('register')}
                >
                  Register
                </button>
              </li>

            </ul>

            {load ? (
              <div className="d-flex justify-content-center py-5">
                <DotLoader color="#0d6efd" size={50} />
              </div>
            ) : activeTab === 'login' ? (

              /* LOGIN FORM */
              <form onSubmit={handleForm}>

                <div className="mb-3">
                  <label className="form-label">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Password
                  </label>

                  <div className="input-group">
                    <input
                      type={show ? 'text' : 'password'}
                      className="form-control"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />

                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShow(!show)}
                    >
                      {show ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 mt-3"
                  disabled={load}
                >
                  Login
                </button>

              </form>

            ) : (

              /* REGISTER FORM */
              <form onSubmit={handleRegister}>

                <div className="mb-3">
                  <label className="form-label">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter your name"
                    value={registerData.name}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Minimum 6 characters"
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    minLength={6}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Contact
                  </label>

                  <input
                    type="tel"
                    name="contact"
                    className="form-control"
                    placeholder="Enter contact number"
                    value={registerData.contact}
                    onChange={handleRegisterChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Address
                  </label>

                  <textarea
                    name="address"
                    className="form-control"
                    placeholder="Enter your address"
                    value={registerData.address}
                    onChange={handleRegisterChange}
                    rows={3}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 mt-3"
                  disabled={load}
                >
                  Create Account
                </button>

              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  )
}

export default Login
