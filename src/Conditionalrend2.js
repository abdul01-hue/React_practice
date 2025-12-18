import React from "react";

class Conditionalrend2 extends React.Component{
    constructor(){
        super()
        this.state={islogged:true}
    }
    render(){
        if(this.state.islogged){
            return <h1>the condition is true from class component</h1>
        }
        else{
            return <h1>this is false condition from class component</h1>
        }
    }
}
export default Conditionalrend2