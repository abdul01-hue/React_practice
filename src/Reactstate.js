import React from "react";

class Reactstate extends React.Component{
    constructor(){
        super()
        this.state={message:"hi hello",content:"welcome here"}
    }
    changeMessage(){
        this.setState(
            {message:"bye bye",content:"thanks for comming"}
        )
    }

    render(){
        return(
            <>
        <h1 style={{backgroundColor:"bisque"}}>This is class component for react state</h1>
        <p>{this.state.message}</p>
        <p>{this.state.content}</p>
        <button onClick={()=>this.changeMessage()}>Click here</button>

        </>
        )
    }
}
export default Reactstate