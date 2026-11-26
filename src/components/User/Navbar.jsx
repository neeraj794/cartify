import React from 'react'
import { NavLink } from 'react-router'
import cartifyLogo from '../../assets/images/cartify_logo.png'

const Navbar = () => {
    return (
        <>
            <div className="navbar">
                <div className="logo">
                    <img src={cartifyLogo} alt="Cartify" />
                </div>
                <div className="links">
                    <ul>
                        <li><NavLink to="/adminportal/">HOME</NavLink></li>
                        <li><NavLink to="/adminportal/products">PRODUCTS</NavLink></li>
                        <li><NavLink to="/adminportal/users">USERS</NavLink></li>
                        <li><NavLink to="/">LOGOUT</NavLink></li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Navbar
