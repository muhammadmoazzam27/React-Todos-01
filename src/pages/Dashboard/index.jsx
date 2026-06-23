import { Routes, Route } from 'react-router-dom'

import User from './User/user'

const Dashboard = () => {
  return (
    <>
    <Routes>
        <Route path='user' element={<User />} />
    </Routes>
    </>
  )
}

export default Dashboard