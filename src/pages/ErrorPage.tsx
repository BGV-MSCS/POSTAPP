import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from "react-router";
export default function ErrorPage(){
    const navigate = useNavigate();
    function back(){
         navigate('/',{replace: true});
    }
    return (
        <div className="h-screen w-screen flex flex-col">
            <div className="w-full"><button onClick={back}><FontAwesomeIcon icon={faArrowLeft} className="h-5 w-16 font-bold text-4xl text-fuchsia-600"/></button></div>
                 <div className="h-[75%] w-full flex justify-center items-center d">
                 <div className="h-1/2 w-lg my-auto mx-2 bg-white">
                  <img src="/public/404Error.gif" alt="404Error" className="h-full w-full object-contain"></img>
                  </div>
                 </div>
        </div>
    );
}