import React from "react";

function Conditionalrend(props){
    if(props.isLogged){
        return <h1>the condition is true from functional component</h1>
    }
    else{
        return <h1>the condition is false from functional component</h1>
    }
    
    
}
export default Conditionalrend