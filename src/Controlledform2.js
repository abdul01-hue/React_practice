import React from "react";
import { useState } from "react";

function Controlledform2(){
    const[firstname,setFirstname]=useState("");
    const[lastname,setLastname]=useState("")
    const[password,setPassword]=useState("")
    const[confirmpassword,setConfirmpassword]=useState("")
    const[mobileno,setMobileno]=useState("")
    const[email,setEmail]=useState("")
    const[dob,setDob]=useState("")
    const[gender,setGender]=useState()
    const[selectstate,setSelectstate]=useState("")
    const[selectcourse,setSelectcourse]=useState("")
    const[delivery,setDelivery]=useState("")
    const[comments,setComments]=useState("")
    const[passworderror,setPassworderror]=useState(false)




    const handeloptionchange=(event)=>{
        setGender(event.target.value)
    }

  

    const handeloptiondelivery=(event)=>{
        setDelivery(event.target.value)

    }

    const handleSubmit=(e)=>{
        e.preventDefault()
    if(password!==confirmpassword){
       setPassworderror(true)
    }
    else{   
        setPassworderror(false)
        console.log("firstname is "+firstname)
        console.log("lastname is "+lastname)
        console.log("password is "+password)
        console.log("mobileno is "+mobileno)
        console.log("email is "+email)
        console.log("Date of birth is "+dob)
        console.log("gender is "+gender)
        console.log("state is "+selectstate)
        console.log("course enrolled is "+selectcourse)
        console.log("delivery mode is "+delivery)
        console.log("comments is "+comments)
    }

    }




return(
    <>
    <form className="registrationform" onSubmit={handleSubmit}>
        <fieldset>
            <legend>Personal Information</legend>
            <div className="formdiv">
                <label>First Name:</label>
                <input type="text" placeholder="Enter your first name" id="firstname" value={firstname} onChange={(e)=>setFirstname(e.target.value)} required></input>
            </div>

            <div className="formdiv">
                <label>Last Name:</label>
                <input type="text" placeholder="Enter your last name" id="lastname" required value={lastname} onChange={(e)=>setLastname(e.target.value)}></input>
            </div>

            <div className="formdiv">
                <label>Password:</label>
                <input type="password" placeholder="Enter your password" id="password" name="password" maxLength={10} value={password} onChange={(e)=>setPassword(e.target.value)} required></input>
            </div>

            <div className="formdiv">
                <label>Confirm Password:</label>
                <input type="password" placeholder="Enter your password again" id="confirmpassword" name="confirmpassword" maxLength={10} value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)} required></input>
            </div>

            <div className="formdiv">
                <label>Mobile no:</label>
                <input type="text" placeholder="Enter your Mobileno" id="mobile" name="mobile" maxLength={10} value={mobileno} onChange={(e)=>setMobileno(e.target.value)} required></input>
            </div>

            <div className="formdiv">
                <label>Email:</label>
                <input type="email" placeholder="Enter your email" id="email" name="email" value={email} onChange={(e)=>setEmail(e.target.value)} required></input>
            </div>

            <div className="formdiv">
                <label>Date of Birth:</label>
                <input type="date" id="dob" name="dob" value={dob} onChange={(e)=>setDob(e.target.value)} required></input>
            </div>

            <div className="formdiv">
                <label>Gender:</label>
                <input type="radio" className="gender" value="Male" name="gender"  checked={gender==="Male"} onChange={handeloptionchange} required></input><label>Male</label>
                <input type="radio" className="gender" value="Female" name="gender"  checked={gender==="Female"} onChange={handeloptionchange} required></input><label>Female</label>
                <input type="radio" className="gender" value="Others" name="gender" checked={gender==="Others"} onChange={handeloptionchange} required></input><label>Others</label>
            </div>

            <div className="formdiv">
                <label>Select State:</label>
                <select id="selectstate" value={selectstate} onChange={(e)=>{setSelectstate(e.target.value)}} required>
                    <option>--select state--</option>
                    <option>Karnataka</option>
                    <option>Maharastra</option>
                    <option>Tamil Nadu</option>
                    <option>Kerla</option>
                </select>               
            </div>

    </fieldset>

    <fieldset>
        <legend>Course Information</legend>

        <div className="formdiv">
            <label>Select Course</label>
            <select id="selectcourse" value={selectcourse} onChange={(e)=>{setSelectcourse(e.target.value)}} required>
                <option>--select course--</option>
                <option>Java Full Stack</option>
                <option>Python Full Stack</option>
                <option>Software Testing</option>
                <option>Data Science</option>
            </select>
         </div>

         <div className="formdiv">
            <label>Delivery mode:</label>
            <input type="radio" className="delivery" value="Online" name="delivery" checked={delivery==="Online"} onChange={handeloptiondelivery} required></input><label>Onilne</label>
            <input type="radio" className="delivery" value="Offline" name="delivery" checked={delivery==="Offline"} onChange={handeloptiondelivery} required></input><label>Offline</label>

         </div>

         <div className="formdiv">
            <label>Comments:</label>
            <textarea id="comments" value={comments} onChange={(e)=>setComments(e.target.value)} required></textarea>
         </div>

    </fieldset>

    <br></br>

    {passworderror && <p>password doesnt match</p>}
    

    <button type="submit">Register</button>










    </form>
    </>
)
}

export default Controlledform2