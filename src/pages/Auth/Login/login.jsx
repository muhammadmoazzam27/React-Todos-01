
import { useState } from "react";
import { Button, Col, Form } from "antd";
import { Link, useNavigate } from "react-router-dom";

import "../../../config/global";
import { useAuthContext } from "../../../context/Auth";

const initialState = { email: '', password: '' }


const Login = () => {

  const { isProcessing, setIsProcessing, isAppLoading, setIsAppLoading } = useAuthContext()
  const { dispatch } = useAuthContext()

  const navigate = useNavigate()


  const [state, setState] = useState(initialState)

  const handleChange = e => setState(s => ({ ...s, [e.target.name]: e.target.value }))

  const handleLogin = () => {

    let { email, password } = state

    const users = JSON.parse(localStorage.getItem("Users")) || []

    const user = users.find(
      user => user.email === email && user.password === password
    )

    if (!user) {
      window.toastify("Invalid Credentials", "error");
      setIsProcessing(false)
      return
    }

    setIsProcessing(true)

    localStorage.setItem("user", JSON.stringify(user))
    dispatch({ isAuth: true, user })
    window.toastify("Login successfull", "success");
    setIsProcessing(false)
    navigate("/")
    setIsAppLoading(true)

    setTimeout(() => {
      setIsAppLoading(false)
    }, 300);

    console.log('user', user)

  }

  return (
    <main className="auth">

      <div className="register-page">
        <div className="register-card">
          <h2 className="register-title">Login Page</h2>

          <Form>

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
              <Button size="large" block className="btn btn-register-submit text-light my-2" loading={isProcessing} htmlType="submit" onClick={handleLogin}>Login</Button>
            </Col>
          </Form>
          <div className="divider"></div>
          <p className="login-redirect">Don't hava an Account? <Link className="link text-info" to='/auth/register'>Register</Link></p>
        </div>
      </div>
    </main>
  )
}

export default Login