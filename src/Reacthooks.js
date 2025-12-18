import React from "react";
import {useState} from "react";

function Reacthooks(){
    const[count,setCount]=useState(0)
    return(
        <>
        <h1>This is React hooks for count which has intial val zero click the button to increase the count val</h1>
        <h2>{count}</h2>
        <button onClick={()=>setCount(count+1)}>click here</button>
        </>
    )

}
export default Reacthooks