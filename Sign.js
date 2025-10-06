import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Sign() {
    let navigate=useNavigate();
    let [profilepic,setProfilepic]=useState("./Images.js/image.jpg")
  return (
    <div>
      <center>
            <form style={{height:510,background:'lightpink'}}>
                <h1 style={{color:'white'}}>Login Form</h1><hr></hr>
                <input placeholder='Enter Email Address'></input><br></br>
                 <input placeholder='Enter Password'></input><br></br>
                <input placeholder='Enter Confirm Password'></input><br></br><hr></hr>
                <img style={{width:150,height:100}} alt='profilepic' src={profilepic}></img>
                <input type='file'
                onChange={(event)=>{
                let image=URL.createObjectURL(event.target.file[0])
                setProfilepic(image);
               }}
               ></input>
                <button
                onClick={()=>{
                    navigate("/")
                }}
                >Login</button>
                <button
                onClick={()=>{
                    navigate("/first")
                }}
                >SignIn</button>
            </form>
        </center>
    </div>
  )
}

export default Sign
