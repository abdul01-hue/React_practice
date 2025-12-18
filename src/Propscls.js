import React from "react";

class Propscls extends React.Component{
    render(){
        return(
        <>
        <h1 style={{backgroundColor:"aquamarine"}}>This is props concept from class component eg:book</h1>
        <p>this is {this.props.bookname} written by {this.props.author}</p>
        </>
        )
    }
}
export default Propscls