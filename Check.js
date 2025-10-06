import React from 'react'

function Check() {
    let userEmail=localStorage.getItem("userEmail")
    console.log(userEmail)
  return (
    <div>
      <center>
        <h1>welcome to localStroge {userEmail}</h1>
      </center>
    </div>
  )
}

export default Check
