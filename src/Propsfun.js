import React from "react";

function Propsfun(props){
    return(
        <>
        <h1 style={{backgroundColor:"hotpink"}}>this is the props component using function</h1>
        <p>Cars are the dreams of middleclass boys personally i love the car{props.name}</p>
        <p>I love {props.color} Cars</p>
        </>
    )
}
export default Propsfun