import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addrequest,removeitem } from "./utils/requestslice"

const Request=()=>{
    const requeslist=useSelector((state)=>state.request)

    const dispatch=useDispatch()
    const requesting=async()=>{
        const data1=await axios.get("http://localhost:7777/requeslist/recieved",{withCredentials:true})
            console.log(data1.data)
        dispatch(addrequest(data1.data))
        
    }
    const requestreview=async(_id,status)=>{
     await axios.post("http://localhost:7777/user/request/review/"+_id+"/"+status,{},{withCredentials:true})
     dispatch(removeitem(_id))
    }
    useEffect(()=>{
      requesting()

    },[ ])
    if(requeslist.length==0){return <p>no incoming requests</p>}
    return(<>
        <p className="text-center text-4xl text-bolder">REQUEST LIST</p>

        <div className="flex flex-col gap-3 ms-150 mt-5 ">
           {requeslist.map((val,num)=>(
              <div className="w-70 h-30 border border-lg justify-center pt-10 flex gap-3"  key={num}>
                   <p>{val.fromid.firstname}</p>
                   <p>{val.fromid.lastname}</p>
                   <button className="btn btn-primary" onClick={()=>requestreview(val._id,"accepted")}>Accept</button>
                   <button className="btn btn-secondary" onClick={()=>requestreview(val._id,"rejected")}>Reject</button>
              </div>
           ))}

        </div>

       </>

        
    )
}
export default Request