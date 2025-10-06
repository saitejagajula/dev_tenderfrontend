import axios from "axios";
import { useDispatch } from "react-redux";
import { removefeed } from "./utils/feedslice";

const Feedcard=({user})=>{
    const {_id,firstname,lastname,email}=user;
    console.log(_id)
    const dispatch=useDispatch()

   const requestreview=async(status,id)=>{

    await axios.post("http://localhost:7777/user/request/"+status+"/"+id,{},{withCredentials:true})
    dispatch(removefeed(id))
   }


  
  return(
        <div className="card bg-base-1000 w-96  rounded-lg shadow-sm">

    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />

  <div className="card-body">
    <h2 className="card-title">{firstname}</h2>
    <p>{lastname}</p>
    <p>{email}</p>
    <div className="card-actions justify-between">
                  <button className="btn btn-secondary" onClick={()=>requestreview("ignored",_id)}>Ignored</button>

      <button className="btn btn-primary" onClick={()=>requestreview("interested",_id)}>Interested</button>

    </div>
  </div>
</div>

    )
}
export default Feedcard;