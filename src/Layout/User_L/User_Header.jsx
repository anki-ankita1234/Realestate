
import React from 'react'
import { Link } from 'react-router-dom'

const User_Header = () => {
  return (
    <header id="nav" className="site-header position-fixed text-white bg-dark">
      <nav className="navbar navbar-expand-lg py-2">
        <div className="container">

          {/* Logo */}
          <Link className="navbar-brand" to="/">
            <img src="/images/logo.png" alt="Logo" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="navbar-toggler text-white"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar2"
            aria-controls="offcanvasNavbar2"
            aria-label="Toggle navigation"
          >
            <ion-icon name="menu-outline" style={{ fontSize: 30 }} />
          </button>

          {/* Navbar */}
          <div
            className="offcanvas offcanvas-end"
            tabIndex={-1}
            id="offcanvasNavbar2"
            aria-labelledby="offcanvasNavbar2Label"
          >

            <div className="offcanvas-header">
              <h5
                className="offcanvas-title text-white"
                id="offcanvasNavbar2Label"
              >
                Menu
              </h5>

              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              />
            </div>

            <div className="offcanvas-body">
              <ul className="navbar-nav align-items-center justify-content-end flex-grow-1">

                {/* Home */}
                <li className="nav-item">
                  <Link className="nav-link active me-md-4" to="/">
                    Home
                  </Link>
                </li>

                {/* Properties */}
                <li className="nav-item">
                  <Link className="nav-link me-md-4" to="/properties">
                    Properties
                  </Link>
                </li>

                {/* About */}
                <li className="nav-item">
                  <Link className="nav-link me-md-4" to="/about">
                    About
                  </Link>
                </li>

                {/* Contact */}
                <li className="nav-item">
                  <Link className="nav-link me-md-4" to="/contact">
                    Contact
                  </Link>
                </li>

                {/* Pages Dropdown */}
                <li className="nav-item dropdown">

                  <button
                    className="nav-link dropdown-toggle bg-transparent border-0 me-md-4"
                    id="pagesDropdown"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Pages
                  </button>

                  <ul
                    className="dropdown-menu dropdown-menu-dark"
                    aria-labelledby="pagesDropdown"
                  >
                    <li>
                      <Link to="/about" className="dropdown-item">
                        About
                      </Link>
                    </li>

                    <li>
                      <Link to="/properties" className="dropdown-item">
                        Properties
                      </Link>
                    </li>

                    <li>
                      <Link to="/contact" className="dropdown-item">
                        Contact
                      </Link>
                    </li>
                  </ul>

                </li>

                {/* Login */}
                <li className="nav-item">
                  <Link className="nav-link mx-md-4" to="/login">
                    Login
                  </Link>
                </li>

                {/* Sign Up */}
                <li className="nav-item">
                  <Link
                    className="btn-medium btn btn-primary"
                    to="/register"
                  >
                    Sign Up
                  </Link>
                </li>

              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default User_Header
