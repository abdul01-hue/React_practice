import React from "react";
import "./reacttable.css"
function Reacttables(){
    const person=[{id:7,name:"dhoni",skills:"wicket keeper",team:"csk"},{id:45,name:"rohit",skills:"batsman",team:"mumbai"},{id:8,name:"jaddu",skills:"allrounder",team:"rajastan royals"}]

    return(
        <>
        <h1>React tables</h1>
        <table border={'1'} className="app">
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Skills</th>
                <th>Team</th>
            </tr>
            {person.map((ele)=>{
                return(
                    <tr>
                        <td>{ele.id}</td>
                        <td>{ele.name}</td>
                        <td>{ele.skills}</td>
                        <td>{ele.team}</td>
                    </tr>
                )
            })}
        </table>
        </>
    )






}
    
  

        

export default Reacttables