import { BrowserRouter, Route,Routes } from "react-router-dom"
import Navbar from "./Navbar"
import Profile from "./Profile"
import Login from "./Login"
import Body from "./Body"
import Signup from "./Signup"
import appStore from "./utils/appStore"
import { Provider } from "react-redux"
import Feed from "./Feed";
import Home from "./Home"
import Connections from "./Connections"
import Request from "./Request"

function App() {
  

  return (
    <>
    <Provider store={appStore}>
    <BrowserRouter basename="/">
    <Routes>
      <Route path="/" element={<Body/>}>
  <Route index element={<Home />} /> 
      
      <Route path="/Profile" element={<Profile/>}/>
            <Route path="/request" element={<Request/>}/>

      <Route path="/connections" element={<Connections/>}/>
      <Route path="/feeds" element={<Feed/>}/>
      <Route path="/signup" element={<Signup/>}/>
     <Route path="/login" element={<Login/>}/>
      </Route>
    </Routes>
    </BrowserRouter>
    </Provider>

         </>
  )
}

export default App
