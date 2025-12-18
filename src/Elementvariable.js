import React from "react";

class Elementvariable extends React.Component{
    constructor(){
        super()
        this.state={isLogged:true}
    }
    render(){
        let message;
        if(this.state.isLogged){
            message=<h1>Welcome to Element variable rendering from class Component</h1>
        }
        else{
            message=<h1>the condition is false</h1>
        }
        return <div>{message}</div>
    }
}
export default Elementvariable;