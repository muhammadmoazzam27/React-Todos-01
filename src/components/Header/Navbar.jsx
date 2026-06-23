import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Space } from "antd";

import { useAuthContext } from "../../context/Auth";



export default function Navbar() {

  const { isAuth } = useAuthContext()
  const { handleLogout } = useAuthContext()


  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top custom-navbar">
      <div className="container">
        <Link className="navbar-brand" to='/'>React <span>App</span></Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-controls="navMenu" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 nav-menu">
            <li className="nav-item">
              <Link className="nav-link" to='/home'>Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to='/about'>About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to='/services'>Services</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to='/contact'>Contact</Link>
            </li>
          </ul>

          <div className="d-flex auth-buttons">
            {
              !isAuth ?
                <Space>
                  <Link className="btn btn-success btn-login" type="button" to='/auth/login' >Login</Link>
                  <Link className="btn btn-info btn-register" type="button" to='/auth/register'>Register</Link>
                </Space>
                :
                <Space>
                  <Link className="btn btn-success btn-login" type="button" to='/dashboard/user' >Dashboard</Link>
                  <button className="btn btn-danger" type="button" onClick={handleLogout}>Logout</button>
                </Space>
            }

          </div>
        </div>
      </div>
    </nav>
  );
}