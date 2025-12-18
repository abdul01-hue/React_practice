import React from "react";
import { useState } from "react";

function Reacthooks2(){
    const[content,setContent]=useState('welcome')
    return(
        <>
        <h1>this is eg 2 for react hooks where the welcome content has been changed to thanks</h1>
        <h1>{content}</h1>
        <button onClick={()=>setContent("thanks")}>Click here</button>
        </>
    )
}
export default Reacthooks2