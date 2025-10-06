import axios from "axios";
import { useEffect} from "react";
import Feedcard from "./Feedcard";
import { useDispatch, useSelector } from "react-redux";
import { addSlice } from "./utils/feedslice";

const Feed=()=>{
    // const [array,setarray]=useState([])
              const slicedata=useSelector((state)=>state.feeds)

    const dispatch=useDispatch();

    
    const fetchingdata=async()=>{
        try{
          const res= await axios.get("http://localhost:7777/feed",{
      withCredentials: true,
    })
          const data1=res.data
          console.log(data1)
              


          dispatch(addSlice(data1))
          
          }
          catch(err){
            console.log(err)

          }


    }
    //   console.log(slicedata)
      

    useEffect(()=>{
        
        fetchingdata()
      
    },[])
    if(!slicedata) return;
    if(slicedata.length==0) return<p> no feeds</p>
    return(
       <div className="flex align-center justify-center mt-40">
 
            
                <Feedcard  user={slicedata[0]}/>
       
       </div>
    )
}
export default Feed;