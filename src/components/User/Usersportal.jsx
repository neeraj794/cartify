import React from 'react'
import Navbar from './Navbar'
import { Route, Routes } from 'react-router'
import Home from './../Home'
import Product from './../Product'
import ViewMore from './../../pages/ViewMore'
import About from '../../pages/About'
import Carts from './Carts'
import AddCarts from './AddCarts'

const Usersportal = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route element={<Home role="customer" />} path='/' />
        <Route element={<Product />} path='/products' />
        <Route element={<ViewMore />} path='/viewmore/:id' />
        <Route element={<About/>} path='/about'/>
        <Route element={<Carts/>} path='/carts'/>
        <Route element={<AddCarts/>} path='/addcarts/:id'/>
      </Routes>
    </>
  )
}

export default Usersportal
