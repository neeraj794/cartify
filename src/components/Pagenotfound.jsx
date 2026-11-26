import React from 'react'
import { Link } from 'react-router'

const Pagenotfound = () => {
    document.title = 'Page Not Found'
  return (
    <>
      <h1 style={{textAlign:'center',color:'red'}}>Page Not Found</h1>
      <Link to='/'>Go To HomePage</Link>
    </>
  )
}

export default Pagenotfound
