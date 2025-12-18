import React from "react";

function Propsdestructing(props){
    const{fruit,fruit1}=props
    return(
        <>
        <h1 style={{backgroundColor:"paleturquoise"}}>This is props destructing from functional component</h1>
        <p>the most powerful fruit is {fruit}</p>
        <p>the sweetest fruit is {fruit1}</p>
        </>
    )
}
export default Propsdestructing