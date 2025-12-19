import { NavLink, Outlet } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router";
import axios from "axios";
import { getTheUserStatus , getLoggedUser, getTheUserName} from "../features/userSlice";
import { useAppDispatch, useAppSelector } from "../app/reduxHooks";
import { useEffect } from "react";


export default function NavBar(){
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const status = useAppSelector((state)=>getTheUserStatus(state));
    const userName = useAppSelector((state)=>getTheUserName(state));
     let content;
      useEffect(()=>{
         dispatch(getLoggedUser());
      },[])
    async function handleLogOut(){
        try{
          const response = await axios.post('http://localhost:2345/auth/logout',{},{withCredentials: true});
          if(response.status===200){
              navigate('/login');
          }else{
             console.log("unable to Logout");
          }
        }catch(error){
            console.log(error);
        }
    }
    if(status==="idel"||status==='loading'){
        content = <li className="mr-5 text-fuchsia-600 h-8 px-3 rounded-lg hover:shadow-2xl flex justify-center items-center"><FontAwesomeIcon icon={faCircleUser} className="mr-1 text-2xl" bounce/>UserName....</li>
    }else if(status==='succeeded' && userName.length>0){
        content = <li className="mr-5 text-fuchsia-600 h-8 px-3 rounded-lg hover:shadow-2xl flex justify-center items-center"><FontAwesomeIcon icon={faCircleUser} className="mr-1 text-2xl" bounce/>{userName}</li>
    }else if(status==='failed' && userName.length===0){
       navigate("/", {replace: true});
    }
    return (
       <>
        <nav className="w-screen h-28 bg-white shadow-2xl flex flex-row justify-between items-center fixed">
            <ul className="flex">
                <li className="group/post ml-2 h-8 px-3 border-fuchsia-600 rounded-lg hover:bg-fuchsia-600 flex justify-center items-center"><NavLink to="posts" className="`px-3 group-hover/post:text-white text-fuchsia-600">Posts</NavLink></li>
                <li className="group/post ml-5 h-8 px-3 border-fuchsia-600 rounded-lg hover:bg-fuchsia-600 flex justify-center items-center"><NavLink  to="createPost" className="text-fuchsia-600 px-3 hover:bg-fuchsia-600 group-hover/post:text-white">Create Posts</NavLink></li>
            </ul>
            <ul className="flex">
                {content}
                <li className="mr-2 text-fuchsia-600 h-8 px-3 rounded-lg  hover:shadow-2xl hover:bg-fuchsia-600 hover:text-white flex justify-center items-center" onClick={handleLogOut}>LogOut</li>
            </ul>
        </nav>
        <div className="h-30 bg-fuchsia-600"></div>
        <Outlet/>
        </>
    );
}