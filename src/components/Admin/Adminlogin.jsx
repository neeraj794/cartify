import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

const Adminlogin = () => {
    let [formdata, setFormData] = useState({ email: "", password: "" })
    let [errormsz, setErrorMsz] = useState('')
    const navigate = useNavigate()
    let handleInput = (e) => {
        let key = e.target.name
        let value = e.target.value
        // console.log(key,value)
        setFormData({
            ...formdata,
            [key]: value
        })
        // console.log(key,value)
    }
    let handleSubmit = (e) => {
        e.preventDefault()
        let input = e.target
        let { email, password } = formdata
        let credentials = {
            admin_email: "Admin@gmail.com",
            admin_password: "Admin@123"
        }
        let { admin_email, admin_password } = credentials

        let errorborder = 'solid 2px red'
        let succesnorder = 'solid 2px green'
        if (email === admin_email) {
            input[0].style.border = succesnorder
            if (password === admin_password) {
                input[1].style.border = succesnorder
                toast.success('Login succesfull')
                setErrorMsz('')
                setFormData({ email: "", password: "" })
                navigate('/adminportal')
            } else {
                input[1].style.border = errorborder
                toast.error('password is invalid')
                setErrorMsz(<span style={{ color: 'red' }}>Password is Invalid</span>)
            }
        } else {
            input[0].style.border = errorborder
            toast.error('Invalid Email')
            setErrorMsz('Invlaid Email')
        }
    }
    return (
        <>
            <form action="" onSubmit={handleSubmit}>
                <h2>Admin Login</h2>
                <input
                    type="email"
                    name="email"
                    id=""
                    placeholder='Enter admin email'
                    onChange={handleInput}
                    value={formdata.email} />
                <input
                    type="password"
                    name="password"
                    id=""
                    placeholder='Enter admin password'
                    onChange={handleInput}
                    value={formdata.password} />
                <h1>{errormsz}</h1>
                <button>ADMIN LOGIN</button>
            </form>
        </>
    )
}

export default Adminlogin