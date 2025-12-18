import React from "react";

function Reactlist(){
    const Names=["msd","jaddu","brevis","ruttu","khaleel"]
    const Teams=["csk","rcb","mi","srh","kkr"]

    const namelist=Names.map((element)=>{return <li>{element}</li>})
    const teamlist=Teams.map((element)=>{return <li>{element}</li>})

    return(<>
    <h1>list of players</h1>
    <ul type="square">{namelist}</ul>
    <h1>list of teams</h1>
    <ol type="1" start="5">{teamlist}</ol>
    </>
    )


}
export default Reactlist