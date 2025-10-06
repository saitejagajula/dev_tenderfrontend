 import Profilecard from "./Editprofilecard"
 import {useSelector} from "react-redux";

 const Profile=()=>{
     const data1=useSelector((state)=>state.user)
     console.log(data1)
     
    

    


    return(
        <Profilecard user={data1}/>

    )
}
export default Profile;