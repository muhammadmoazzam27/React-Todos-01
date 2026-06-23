import { createContext, useContext, useEffect, useState } from "react"

const Auth = createContext()

const initialState = { isAuth: false, user: {} }

const AuthContext = ({ children }) => {

  const [isProcessing, setIsProcessing] = useState(false)
  const [isAppLoading, setIsAppLoading] = useState(false)
  // const [isAuth, setIsAuth] = useState(false)
  const [state, setState] = useState(initialState)


  const readProfile = () => {
    const user = JSON.parse(localStorage.getItem("user"))
    if (user) {
      setState({ isAuth: true, user })
      localStorage.setItem('user', JSON.stringify(user))
      setIsAppLoading(true)

      setTimeout(() => {
        setIsAppLoading(false)
      }, 800);
    }
  }




  useEffect(() => readProfile(), [])

  const handleLogout = () => {
    setState(initialState)
    localStorage.removeItem('user')
    window.toastify("A user successfully logout", "success")
  }


  return (
    <Auth.Provider value={{ ...state, isProcessing, setIsProcessing, isAppLoading, setIsAppLoading, dispatch: setState, handleLogout }}>
      {children}
    </Auth.Provider>
  )
}

export default AuthContext

export const useAuthContext = () => useContext(Auth)