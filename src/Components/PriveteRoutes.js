import React from 'react'
import { useAuthContext } from '../Context/Index'
import { Navigate } from 'react-router-dom'

const PriveteRoutes = ({Components}) => {
    const {isAuth} = useAuthContext()

    if (!isAuth) {return <Navigate to={'/auth/login'} />}
  return (
    <>
    <Components />
    </>
  )
}

export default PriveteRoutes