import { useState } from "react";
import Feedcard from "./Feedcard";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "./utils/appslice";

const Profilecard=({user})=>{
  const dispatch=useDispatch()
 
      const [firstname,setfirstname]=useState(user?.firstname);
    const [lastname,setlastname]=useState(user?.lastname);
    const [email,setemail]=useState(user?.email);
  
  const updating=async()=>{
    try{
    const res=await axios.patch("http://localhost:7777/user",{firstname,lastname,email},{withCredentials:true})
    const data1=res?.data
    console.log(data1)
    dispatch(addUser(data1))}
    catch(err){
      console.log(err)
    }
  }

 


    return(<>
    <div className="flex flex-wrap mt-5" >

        <div className="flex flex-wrap">
      <div className="flex items-center justify-center my-5">
      <div className="card bg-base-200 text-primary-content w-120 h-120">
        <div className="card-body items-center justify-center" >
          <h2 className="card-title">Edit Profile</h2>
          <fieldset className="fieldset" style={{marginTop:"20px"}}>
                      <legend className="fieldset-legend">Firstname</legend>
            <input type="text" value={firstname} onChange={(e)=>setfirstname(e.target.value)} className="input" placeholder="Type here" />
                      <legend className="fieldset-legend">laastname</legend>
            <input type="text" value={lastname} onChange={(e)=>setlastname(e.target.value)} className="input" placeholder="Type here" />
            <legend className="fieldset-legend w-50" >Email</legend>
            <input type="text" value={email} onChange={(e)=>setemail(e.target.value)} className="input" placeholder="Type here" />
             </fieldset>
          <div className="card-actions justify-center">
            <button className="btn btn-primary mt-4" onClick={updating} >Save Profile</button>
          </div>
        </div>
      </div>
    </div>

</div>
<Feedcard  className=" ms-5" user={{firstname,lastname,email}}/>
</div>
</>

    )
}
export default Profilecard;