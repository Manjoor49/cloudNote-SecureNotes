import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

const Login = (props) => {
    const [credentials, setCredentials] = useState({email:"", password:""})
    const navigate = useNavigate();

    const handleSubmit = async(e) =>{
      e.preventDefault()
      const response = await fetch("http://localhost:5001/api/auth/login", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({email: credentials.email, password: credentials.password})
      });
      const json = await response.json()
      // console.log(json)
      if(json.success){
        // save auth token and redirect
        localStorage.setItem('token', json.authtoken)
        props.showAlert("Logged-In successfully", "success")
        navigate("/"); //using navigate instead of history.push
      }else{
      props.showAlert("Invalid Credentials", "danger")
      }
    } 



    const onChange = (e) =>{
        setCredentials({...credentials, [e.target.name]: e.target.value})
    }
  return (
    <div className='mt-1'>
      <h2 className='my-3'>Log-In to continue :</h2>
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
                <label htmlFor="email" className="form-label"><b>Email address</b></label>
                <input type="email" className="form-control" value={credentials.email} onChange={onChange} id="email" name="email" aria-describedby="emailHelp"/>
                <div id="emailHelp" className="form-text"><i>We'll never share your email with anyone else.</i></div>
            </div>
            <div className="mb-3">
                <label htmlFor="password" className="form-label"><b>Password</b></label>
                <input type="password" className="form-control" value={credentials.password} onChange={onChange} id="password" name="password"/>
            </div>
            <button type="submit" className="btn btn-primary" >Submit</button>
        </form>
    </div>
  )
}

export default Login
