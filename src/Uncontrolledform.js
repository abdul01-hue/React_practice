import React from "react";
import "./uncontrolledform.css"
function Uncontrolledform(){
    return(
        <>
        <form className="formcontainer">
            <h1 className="one">This is Uncontrolledform</h1>
            <label className="three">UserName:</label>
            <input type="text" name="username"></input>
            <br></br>
            <label className="four">Password:</label>
            <input type="password" name="password"></input>
            <br></br>
            <br></br>
            <button type="submit">Login</button>
        </form>

        </>
    )
}

export default Uncontrolledform

