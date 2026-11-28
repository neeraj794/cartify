import React from 'react'
import Navbar from '../User/Navbar'
import { Routes, Route } from 'react-router'
import Home from '../Home'
import Product from '../Product'
import ViewMore from '../../pages/ViewMore'
import AddProduct from './AddProduct'
import Users from './Users'
import AddUsers from './AddUsers'

const AdminPortal = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route element={<Home role="admin" />} path='/' />
                <Route element={<Product />} path='/products' />
                <Route element={<ViewMore />} path='/viewmore/:id' />
                <Route element={<AddProduct />} path='/addproducts' />
                <Route element={<Users/>} path='/users'/>
                <Route element={<AddUsers/>} path='/addusers'/>
            </Routes>
        </>
    )
}

export default AdminPortal
