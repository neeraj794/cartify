import React from 'react'
import './App.css'
import Landingpage from './components/Landingpage'
import { Routes, Route } from 'react-router'
import Pagenotfound from './components/Pagenotfound'
import ForgotPassword from './pages/ForgotPassword'
import AdminPortal from './components/Admin/AdminPortal'

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<Landingpage />} path={'/'} />
        <Route element={<AdminPortal/>} path={'/adminportal/*'}/>
        <Route element={<ForgotPassword />} path='/forget' />
        <Route element={<Pagenotfound />} path='/*' />
      </Routes>
    </>
  )
}

export default App
