import { Navigate } from 'react-router-dom'
import { useAuthContext } from '../../context/Auth'

const ProtectedRoutes = ({ Component }) => {

    const { isAuth } = useAuthContext()

    if(!isAuth){
        return <Navigate to="/auth/login" />
    }

   return  <Component />
  
}

export default ProtectedRoutes