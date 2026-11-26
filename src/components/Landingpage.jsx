import React, { useState } from 'react'
import Adminlogin from './Admin/Adminlogin'
import Userlogin from './User/Userlogin'
import { Link } from 'react-router'

const Landingpage = () => {
  let [bool, setBool] = useState(true)
  let handleBool = () => {
    setBool(!bool)
  }
  return (
    <>
      <div className="landing-page">
        <div className="container">
          <div className="btnbox">
            <button
              onClick={handleBool}
              className={bool ? 'left' : 'right'}>
              {bool ? 'Admin' : 'User'}
            </button>
          </div>
          <div className="form-box">
            <div>
              {bool ? <Adminlogin /> : <Userlogin />}
            </div>
          </div>
          <div className="forgot-password">
            <Link to='/forget'>Forgot Password?</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Landingpage
