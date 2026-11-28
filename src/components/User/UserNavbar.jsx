import React from 'react'
import { NavLink, useLocation } from 'react-router'

const UserNavbar = () => {
    return (
        <>
            <div className="links">
                <ul>
                    <li><NavLink to="/usersportal/">HOME</NavLink></li>
                    <li><NavLink to="/usersportal/about">ABOUT</NavLink></li>
                    <li><NavLink to="/usersportal/products">PRODUCTS</NavLink></li>
                    <li><NavLink to="/usersportal/carts">CARTS</NavLink></li>
                    <li><NavLink to="/">LOGOUT</NavLink></li>
                </ul>
            </div>
        </>
    )
}

export default UserNavbar
