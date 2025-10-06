import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "./utils/appslice";
import { useNavigate } from "react-router-dom";



const Login = () => {
  
    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const [eerror,setError]=useState({})
    const [networkerror,setnetworkerror]=useState("")

  const errorhandling=()=>{
    let error={}
    if(!email){error.mail="Enter the email id"}
     else if(!password){error.password="Enter the password"}
     return error 
  }
       

    const onclicking=async()=>{
        try{

    const res= await axios.post("http://localhost:7777/login",{email,password},{withCredentials:true})
     const data1= res.data
     console.log(data1)
    dispatch(addUser(data1))
    const errors=errorhandling()
    setError(errors)
   
     
      return navigate("/feeds")}
    
     
        catch(err){
        
           console.error(err.response?.data || err.message);
      setnetworkerror(err.response?.data || "Something went wrong"); 
        
        }


    }

  return (
    <div className="flex items-center justify-center my-5">
      <div className="card bg-green text-primary-content w-90 h-90">
        <div className="card-body items-center justify-center" >
          <h2 className="card-title">LOGIN</h2>
          <fieldset className="fieldset" style={{marginTop:"20px"}}>
            <legend className="fieldset-legend w-50" >Email</legend>
            <input type="text" value={email} onChange={(e)=>setemail(e.target.value)} className="input" placeholder="Type here" />
            {eerror.email && <p className="text-danger">{eerror.email}</p>}
            <legend className="fieldset-legend">Password</legend>
            <input type="text" value={password} onChange={(e)=>setpassword(e.target.value)} className="input" placeholder="Type here" />
                        {eerror.password && <p className="text-danger">{eerror.password}</p>}

          </fieldset>
          <div className="card-actions justify-center">
            <button className="btn" onClick={onclicking}>Log in</button>

          
          </div>
        </div>
      </div>
    {networkerror && <p className="text-danger" >{networkerror}</p>}  
    </div>
  );
};
export default Login;
