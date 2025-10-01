import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Todos from './Todos/Index'

const Dashboard = () => {
  return (
    <>
    <Routes>
      <Route index element={<Navigate to={'/dashboard/todos'} />} />
      <Route path='/todos' element={<Todos />} />
    </Routes>
    </>
  )
}

export default Dashboard