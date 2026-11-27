import React from 'react'
import { NavLink } from 'react-router'

const AdminNavbar = () => {
    return (
        <>
            <div className="links">
                <ul>
                    <li><NavLink to="/adminportal/">HOME</NavLink></li>
                    <li><NavLink to="/adminportal/products">PRODUCTS</NavLink></li>
                    <li><NavLink to="/adminportal/users">USERS</NavLink></li>
                    <li><NavLink to="/">LOGOUT</NavLink></li>
                </ul>
            </div>
        </>
    )
}

export default AdminNavbar
