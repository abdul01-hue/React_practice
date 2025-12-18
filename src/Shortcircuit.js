import React from "react";

function Shortcircuit(props){

    return props.isLogged && (<div><h1>this is true conditon from short circuit opertor using functional component</h1></div>)
}
export default Shortcircuit