import React from 'react'
import './App.css'
import Landingpage from './components/Landingpage'
import { Routes, Route } from 'react-router'
import Pagenotfound from './components/Pagenotfound'
import ForgotPassword from './pages/ForgotPassword'
import AdminPortal from './components/Admin/AdminPortal'
import Usersportal from './components/User/Usersportal'

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<Landingpage />} path={'/'} />
        <Route element={<AdminPortal/>} path={'/adminportal/*'}/>
        <Route element={<Usersportal/>} path={'/usersportal/*'}/>
        <Route element={<ForgotPassword />} path='/forget' />
        <Route element={<Pagenotfound />} path='/*' />
      </Routes>
    </>
  )
}

export default App
