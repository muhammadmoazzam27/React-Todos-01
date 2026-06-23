import { Navigate, Route, Routes } from "react-router-dom"
import Frontend from "./Frontend"
import Auth from "./Auth"
import Dashboard from "./Dashboard"
import { useAuthContext } from "../context/Auth"
import ProtectedRoutes from "../components/Misc/ProtectedRoutes"

const Index = () => {

  const { isAuth } = useAuthContext()

  return (
    <>
    <Routes>
      <Route path="/*" element={<Frontend />} />
      <Route path="/auth/*" element={!isAuth ? <Auth /> : <Navigate to="/dashboard/user" />} />
      <Route path="/dashboard/*" element={ <ProtectedRoutes Component={Dashboard} /> } />
    </Routes>
    </>
  )
}

export default Index