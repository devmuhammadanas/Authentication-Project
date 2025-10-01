import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import Frontend from './Frontend/Index'
import Dashboard from './Frontend/Deshboard/Index'

import Auth from '../Auth/Index'
import { useAuthContext } from '../Context/Index'
import PriveteRoutes from '../Components/PriveteRoutes'

const AppRoutes = () => {

  const { isAuth } = useAuthContext()

  return (
    <>
      <Routes>
        <Route path='/*' element={<Frontend />} />
        <Route path='/auth/*' element={!isAuth ? <Auth /> : <Navigate to={'/'} />} />
        <Route path='/dashboard/*' element={<PriveteRoutes Components={Dashboard} />} />
      </Routes>
    </>
  )
}

export default AppRoutes