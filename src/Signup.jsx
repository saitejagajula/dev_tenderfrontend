import { useState } from "react";
import axios from "axios";

const Signup = () => {
    const [firstname,setfirstname]=useState("");
    const [lastname,setlastname]=useState("");
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");


    const onclicking=async()=>{
        try{
    const res= await axios.post("http://localhost:7777/signup",{firstname,lastname,email,password},{withCredentials:true})
        console.log(res)}
        catch(err){
            console.log(err)
        
        }
    }

  return (
    <div className="flex items-center justify-center my-5">
      <div className="card bg-base-200 text-primary-content w-120 h-120">
        <div className="card-body items-center justify-center" >
          <h2 className="card-title">SIGNUP</h2>
          <fieldset className="fieldset" style={{marginTop:"20px"}}>
                      <legend className="fieldset-legend">Firstname</legend>
            <input type="text" value={firstname} onChange={(e)=>setfirstname(e.target.value)} className="input" placeholder="Type here" />
                      <legend className="fieldset-legend">lastname</legend>
            <input type="text" value={lastname} onChange={(e)=>setlastname(e.target.value)} className="input" placeholder="Type here" />
            <legend className="fieldset-legend w-50" >Email</legend>
            <input type="text" value={email} onChange={(e)=>setemail(e.target.value)} className="input" placeholder="Type here" />
            <legend className="fieldset-legend">Password</legend>
            <input type="text" value={password} onChange={(e)=>setpassword(e.target.value)} className="input" placeholder="Type here" />
            
          </fieldset>
          <div className="card-actions justify-center">
            <button className="btn" onClick={onclicking}>Signup</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Signup;
