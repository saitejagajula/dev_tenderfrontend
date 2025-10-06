import { Link } from "react-router-dom";

const Home=()=>{
    return(

       <div className="flex justify-center mt-60">
       <Link to="/signup"> <button className="  btn btn-secondary text-3xl ">CREATE ACCOUNT</button></Link>
</div>
    )
}
export default Home;