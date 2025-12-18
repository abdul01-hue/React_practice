import React from "react";

class Reactevent2 extends React.Component{
    clickhandler(){
        alert("this is alert")
    }
    render(){
        return(
            <>
            <h1 style={{backgroundColor:"cornflowerblue"}}>This is react event from class component</h1>
            <button onClick={this.clickhandler}>click here</button>
            </>
        )
    }
}
export default Reactevent2