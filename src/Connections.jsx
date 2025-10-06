import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addconnection } from "./utils/connectionslice";
import { useEffect } from "react";

const Connections=()=>{
    const data1=useSelector((state)=>state.connections)
    console.log(data1)

    // console.log(data1)
    const dispatch=useDispatch()

     const gettingcon=async()=>{
        try{
            const res=await axios.get("http://localhost:7777/loggedinuser/connectionlist",{withCredentials:true})
          
        
            dispatch(addconnection(res.data))}
            catch(err){
                console.log(err)
            }

        }
      useEffect(()=>{
        gettingcon();
      },[])
      if(!data1) return <p>Page Loading</p>
      if(data1.length==0) return <p>No Connections Found</p>

    return(<>
        <p className="text-center text-4xl text-bolder">Connections</p>

        <div className="flex flex-col gap-3 ms-150 mt-5 ">
           {data1.map((val,num)=>(
              <div className="w-70 h-30 border border-lg justify-center pt-10 flex gap-3"  key={num}>
                   <p>{val.firstname}</p>
                   <p>{val.lastname}</p>
              </div>
           ))}

        </div>

       </>
    )
}
export default Connections;