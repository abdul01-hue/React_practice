import React from "react";
import Functional from "./Functional";
import Componentclass from "./Componentclass";
import Propsfun from "./Propsfun";
import Propscls from "./Propscls";
import Propsdestructing from "./Propsdestructing";
import Reactstate from "./Reactstate";
import Reactevent from "./Reactevent";
import Reactevent2 from "./Reactevent2";
import Conditionalrend from "./Conditionalrend";
import Conditionalrend2 from "./Conditionalrend2";
import Elementvariable from "./Elementvariable";
import Ternaryoperator from "./Ternaryoperator";
import Shortcircuit from "./Shortcircuit";
import Reacthooks from "./Reacthooks";
import Reacthooks2 from "./Reacthooks2";
import Uncontrolledform from "./Uncontrolledform";
import Controlledform from "./Controlledform";
import Reactlist from "./Reactlist";
import Reacttables from "./Reacttables";
import Controlledform2 from "./Controlledform2";
function App(){
  var condition=false
  var condition1=false
  var condition2=true
  return (
    <div>
    <Functional/>
    <Componentclass/>
    <Propsfun name="BMW" color="Yellow"/>
    <Propscls bookname="react book" author="jordan walkie"/>
    <Propsdestructing fruit="Apple" fruit1="mango"/>
    <Reactstate/>
    <Reactevent/>
    <Reactevent2/>
    <Conditionalrend isLogged={condition}/>
    <Conditionalrend2/>
    <Elementvariable/>
    <Ternaryoperator isLogged={condition1}/>
    <Shortcircuit isLogged={condition2}/>
    <Reacthooks/>
    <Reacthooks2/>
    <Uncontrolledform/>
    <Controlledform/>
    <Reactlist/>
    <Reacttables/>
    <Controlledform2/>
    </div>
  )
}
export default App
    
