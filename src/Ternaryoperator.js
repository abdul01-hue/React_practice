import React from "react";

function Ternaryoperator(props){
    const{isLogged}=props//props destructiong concept 
    return isLogged?(<div><h1>Welcome</h1></div>):(<div><h1>this is false condition applied in ternary operator using the functional component</h1></div>)
    
    
}
export default Ternaryoperator;