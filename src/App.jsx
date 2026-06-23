import './App.scss'

import ScreenLoader from './components/Misc/Screen-loader.jsx';
import { useAuthContext } from './context/Auth.jsx';

import Routes from "./pages/Routes.jsx";

function App() {

  const { isAppLoading } = useAuthContext()

  return (
    <>
      {
        !isAppLoading ?
          <Routes />
          : <ScreenLoader />
      }
    </>
  )
}

export default App
