import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { removeuser } from "./utils/appslice";
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom"

const Navbar=()=>{
  const user=useSelector((state)=>state.user)
  // console.log(user.email)
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const logout=async()=>{
    try{
    axios.post("http://localhost:7777/logout",{},{withCredentials:true})
    dispatch(removeuser())
    navigate("/login")

    }
    catch(err){
      console.log(err);
      
    }
  }

    return(
        <div className="navbar  bg-base-700 shadow-sm">
  <div className="flex-1">
    <Link className="btn btn-ghost text-xl" to={user ? "/feeds" : "/"} >DEV TIS  NDER</Link>
  </div>
   {user ? (<div className="flex gap-2">
    <p className="mt-2">Welcome</p>
    <p className="mt-2">{user?.firstname}</p>

    <div className="dropdown dropdown-end mx-5">
     
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full ">
        <img
            alt="Tailwind CSS Navbar component"
            src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcR2ShFFB7gWTEuijqYSW0gxq4a8XjQEvZzsg2bASjakrRM7aCerBAWLQPYMVjFqwCSx0lJMqpqRlVkBrAU6PU27Y_6dlUP-kRnJshHgSAxIWA" />
        </div>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <Link to ="/profile" className="justify-between">
            Profile
            <span className="badge">New</span>
          </Link>
        </li>
        <li>
        <Link to ="/feeds" >
           Feeds
          </Link>
        </li>
        <li>
        <Link to ="/connections" >
           connections
          </Link>
        </li>
        <li>
        <Link to ="/request" >
           Request  
          </Link>
        </li>
        <li><a>Settings</a></li>
        <li><Link to="/" onClick={logout}>Logout</Link></li>
      </ul>
    </div>
  </div>) :(<div className="flex gap-2 mx-5">
    <Link to="/login">
        <button className="border rounded-lg h-10 w-35">LogIn</button>
</Link>
  </div>)}
</div>

    )
}
export default Navbar;