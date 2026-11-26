import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

const AddUsers = () => {
    const navigate = useNavigate()
    const [confirmPassword, setConfirmPassword] = useState("")
    let [formdata, setFormData] = useState({
        firstname: "",
        surname: "",
        phone: "",
        email: "",
        password: "",
        dob: "",
        place: ""
    })
    let handleInput = (e) => {
        let key = e.target.name
        let val = e.target.value
        let res = {
            ...formdata,
            [key]: val
        }
        setFormData(res)
    }
    let handleSubmit = async (event) => {
        event.preventDefault()

        if (formdata.password !== confirmPassword) {
            toast.error('Passwords do not match')
            return
        }

        try {
            await axios.post('http://localhost:4000/users', formdata)
            setFormData({
                firstname: "",
                surname: "",
                phone: "",
                email: "",
                password: "",
                dob: "",
                place: ""
            })
            setConfirmPassword("")
            toast.success('User is registered')
            navigate('/adminportal/users')
        } catch (error) {
            toast.error(`Network Error : API server ${error}`)
        } finally {
            console.log('Done...!')
        }
    }
    return (
        <>
            <div className="add-users">
                <div className="head">
                    <h1>Add Users Details</h1>
                    <button onClick={() => navigate('/adminportal/users')}>
                        Close
                    </button>
                </div>
                <div className="form-box">
                    <form action="" onSubmit={handleSubmit}>
                        <label htmlFor="">
                            User Name :
                            <input type="text" name="firstname" value={formdata.firstname} id="" placeholder='Enter your First Name' onChange={handleInput} required />
                            <input type="text" name="surname" value={formdata.surname} id="" placeholder='Enter your lastname' onChange={handleInput} required />
                        </label>
                        <label htmlFor="">
                            Contact Number :
                            <input type="tel" name="phone" value={formdata.phonr} id="" placeholder='Enter your Number' pattern='[6-9]{1}[0-9]{9}' onChange={handleInput} required />
                        </label>
                        <label htmlFor="">
                            Email Address :
                            <input type="email" name="email" value={formdata.email} id="" placeholder='Enter your Email Address' onChange={handleInput} required />
                        </label>
                        <label htmlFor="">
                            Password :
                            <input type="password" name="password" value={formdata.password} id="" placeholder='Enter your password' autoComplete="new-password" onChange={handleInput} required />
                        </label>
                        <label htmlFor="">
                            Confirm Password :
                            <input type="password" name="confirmPassword" value={confirmPassword} id="" placeholder='Confirm your password' autoComplete="new-password" onChange={(event) => setConfirmPassword(event.target.value)} required />
                        </label>
                        <label htmlFor="">
                            Date of Birth :
                            <input type="date" name="dob" value={formdata.dob} id="" onChange={handleInput} required />
                        </label>
                        <label htmlFor="">
                            Place :
                            <input type="text" name="place" value={formdata.place} id="" placeholder='Enter your place' onChange={handleInput} required />
                        </label>
                        <button>Add Users</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddUsers
