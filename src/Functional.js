import React from "react";
function App() {
  var name = "mujeeb";
  var age = 22; 
  var person={collage:"cahcet",degree:"cse"}
  var myStyle={color:"greenyellow",fontSize:"20px"}
  
  return(
    <>
    <h1 style={{backgroundColor:"greenyellow"}}>this is my name {name} k from functional component</h1>
    <h2>this is my age {age}</h2>
    <p>i am from {person.collage}</p>
    <p style={myStyle}>the dept is {person.degree}</p>
    </>
  )
}
export default App;
