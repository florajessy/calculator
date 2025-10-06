import React, { useRef } from 'react'
import { useNavigate } from 'react-router-dom';

function Login() {
    let navigate=useNavigate();
    let emailRefEx=/^[a-zA-Z0-9]+@(?:[a-zA-Z0-9]+\.)+[A-Za-z]+$/;
    let emailRef=useRef();
    let passRefEx=/^[@#][A-Za-z0-9]{7,13}$/;
    let passRef=useRef();
  return (
    <div>
        <center>
            <form>
                <h1 style={{color:'white'}}>Login Form</h1><hr></hr>
                <input ref={emailRef} 
                placeholder='Enter Email Address'></input><br></br>
                <input ref={passRef} placeholder='Enter Password'></input><br></br><hr></hr>
                <button onClick={()=>{
                    let email=emailRef.current.value;
                    let validEmail=emailRefEx.test(email);
                    let password=passRef.current.value;
                    let validPassword=passRefEx.test(password)
                    if(validEmail){
                        navigate('/demo')
                        // localStorage.setItem("userEmil",email)
                        // navigate('/check')
                    }else if(validPassword){
                         navigate('/demo')
                    }else{
                        alert('invalid')
                    }
                }
                }

                >Submit</button>
                <button onClick={()=>{
                    navigate("/sign")
                }}
                >SignUp</button>
            </form>
        </center>
      
    </div>
  )
}

export default Login
