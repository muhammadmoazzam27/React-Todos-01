import { createContext, useContext, useEffect, useState } from "react"

const Auth = createContext() 

const initialState = { isAuth: false, user: {} }

const AuthContext = ({ children }) => {

  const [isProcessing, setIsProcessing] = useState(false)
  const [isAppLoading, setIsAppLoading] = useState(false)
  const [isAuth, setIsAuth] = useState(false)
  const [state, setState] = useState(initialState)


  // useEffect(
  //   () => {
  //     const user = JSON.parse(localStorage.getItem("user")) || []
  //     if (user) {
  //       setState({ isAuth: true, user: { user } })
  //       setIsProcessing(false)
  //     }
  //   }
  // )

  const handleLogout = () => {
    setState(initialState)
    localStorage.removeItem('user')
  }


  return (
    <Auth.Provider value={{ ...state, isProcessing, isAuth, setIsAuth, setIsProcessing, isAppLoading, setIsAppLoading, dispatch: setState, handleLogout }}>
      {children}
    </Auth.Provider>
  )
}

export default AuthContext

export const useAuthContext = () => useContext(Auth)