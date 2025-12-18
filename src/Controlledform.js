import React from "react";
import {useState} from "react";

function Controlledform(){
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const[confirmpassword,setConfirmpassword]=useState("");

    const handlesubmit=(e)=>{
    
        e.preventDefault();
        if(password===confirmpassword){
        console.log("Username:",username);
        console.log("Password:",password);
        console.log("confirm Password",confirmpassword);
        }
        else{
            alert("passwords do not match");
        }
    }
    



    return(
        <>
        <form className="formcontainer" onSubmit={handlesubmit}>
            <h1>Controlled Form</h1>
            <label>Username:</label>
            <input type="text" name="username" value={username} onChange={(e)=>setUsername(e.target.value)}></input>
            <br></br>
            <label>Password:</label>
            <input type="password" name="password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
            <label>Confirm Password:</label>
            <input type="password" name="confirmpassword" value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)}></input>
            <br></br>
            <br></br>
            <button type="submit">Login</button>
        </form>
        </>
    )
}
export default Controlledform