
import { useState } from "react";
import { Button, Col, Form } from "antd";
import { Link, useNavigate } from "react-router-dom";

import "../../../config/global";
import { useAuthContext } from "../../../context/Auth";

const initialState = { fullName: '', email: '', password: '', confirmPassword: '' }


const Register = () => {

  const navigate = useNavigate()

  const { isProcessing, setIsProcessing } = useAuthContext()

  const [state, setState] = useState(initialState)


  const handleChange = e => setState(s => ({ ...s, [e.target.name]: e.target.value }))

  const handleRegister = (e) => {

    e.preventDefault()


    let { fullName, email, password, confirmPassword } = state

    if (fullName.length < 3 || fullName.trim() === "") {
      return window.toastify("Please enter your full name", "error");
    }
    if (!window.isValidEmail(email)) {
      return window.toastify("Please enter your valid email", "error");
    }
    if (password.length < 6 || password.trim() === "") {
      return window.toastify("Enter password must be at least 6 characters", "error");
    }
    if (confirmPassword !== password) {
      return window.toastify("Password does not match", "error");
    }

    const users = JSON.parse(localStorage.getItem("Users")) || []

    const isUserFound = users.find(
      user => user.email === email
    )

    if (isUserFound) {
      return window.toastify("User already exist", "error")
    }

    const user = { fullName, email, password, UID: window.getRandomId(), status: 'active', role: 'sutdent' }

    setIsProcessing(true)
    users.push(user)
    localStorage.setItem("Users", JSON.stringify(users))
    window.toastify("A new user has been successfully registered", "success");
    navigate('/auth/login')

    setTimeout(() => {
      setIsProcessing(false)
    }, 1000);

    console.log('user', user)

  }

  return (
    <main className="auth">

      <div className="register-page">
        <div className="register-card">
          <h2 className="register-title">Register Page</h2>
          <p className="register-subtitle">Create a new Account</p>

          <Form>
            <Col span={24}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" name="fullName" className="form-control" placeholder="Enter your full name" onChange={handleChange} />
              </div>
            </Col>

            <Col span={24}>
              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input type="email" name="email" className="form-control" placeholder="Enter your email" onChange={handleChange} />
              </div>
            </Col>

            <Col span={24}>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" name="password" className="form-control" placeholder="Enter Password" onChange={handleChange} />
              </div>
            </Col>

            <Col span={24}>
              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input type="password" name="confirmPassword" className="form-control" placeholder="Confirm Password" onChange={handleChange} />
              </div>
            </Col>
            <Col span={24}>
              <Button size="large" block className="btn btn-register-submit text-light my-2" loading={isProcessing} htmlType="submit" onClick={handleRegister}>Create Account</Button>
            </Col>
          </Form>
          <div className="divider"></div>
          <p className="login-redirect">Already hava an Account? <Link className="link text-info" to='/auth/login'>Login</Link></p>
        </div>
      </div>
    </main>
  )
}

export default Register