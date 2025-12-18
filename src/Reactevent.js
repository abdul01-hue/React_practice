import React from "react";

function Reactevent(){
    function eventhandel(){
        alert("this is alert from event handler")
    }
    return(
        <>
        <h1 style={{backgroundColor:"blanchedalmond"}}>This is react event from functional component</h1>
        <button onClick={eventhandel}>click here</button>
        </>
    )
}
export default Reactevent;