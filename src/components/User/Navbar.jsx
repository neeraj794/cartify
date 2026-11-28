import React from 'react'
import { NavLink, useLocation } from 'react-router'
import cartifyLogo from '../../assets/images/cartify_logo.png'
import AdminNavbar from '../Admin/AdminNavbar'
import UserNavbar from '../User/UserNavbar'

const Navbar = () => {
    const location = useLocation()
    let path = location.pathname
    let bool = path.startsWith('/adminportal')
    return (
        <>
            <div className="navbar">
                <div className="logo">
                    <img src={cartifyLogo} alt="Cartify" />
                </div>
                <>
                {bool ?  <AdminNavbar/> : <UserNavbar/>}
                </>
            </div>
        </>
    )
}

export default Navbar
