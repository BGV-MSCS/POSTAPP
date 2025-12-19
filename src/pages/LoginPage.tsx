/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
import { NavLink } from "react-router";
import { FormEvent, startTransition, useActionState, useEffect  } from "react";
import { useNavigate } from "react-router";
import { instance } from "./axiosInstance";
import CircularProgress from '@mui/joy/CircularProgress';


export default function LoginPage(){
    return (
    <div className="bg-fuchsia-300 h-screen w-screen flex flex-col md:flex-row">
        <LoginImage/>
        <LoginForm />
    </div>
    );
}

function LoginImage(){
    return (
        <div className="h-1/2 w-full bg-fuchsia-600 md:h-full">
          <img src="/public/login.png" alt="Login Image" className="h-full w-full object-contain md:object-contain"></img>
        </div>
    );
}
function LoginForm(){
   const [state, formAction, isPending] = useActionState(fn,"");
   const navigate = useNavigate();

   function handleSubmit(e: FormEvent<HTMLFormElement>){
    e.preventDefault();
    startTransition(()=>{
        formAction(new FormData(e.currentTarget));
    })
   }
   useEffect(() => {
    if (state === "Success") {
      navigate("/",{replace: true});
    }
  }, [state, navigate]);

    return (
       <>
        <form className="h-1/2 w-full p-2 flex flex-col items-center md:h-full md:justify-center" onSubmit={(e)=>handleSubmit(e)}>
         <h2 className="text-4xl font-bold text-white my-2.5 md:text-3xl">Please Login! to Continue</h2>
         <input type="text" placeholder="email" className="w-3/4 h-10 block outline-none pl-2 rounded-sm bg-fuchsia-400 mt-2  caret-white lg:w-1/2 lg:mt-10 text-white" name="emailAddress" disabled={isPending} autoComplete="off"></input>
         <input type="password" placeholder="password" className="w-3/4 block h-10 outline-none pl-2 rounded-sm bg-fuchsia-400 mt-2  caret-white lg:w-1/2 lg:mt-5 text-white" name="password" disabled={isPending} autoComplete="off"></input>
         <span className="text-white mt-1 lg:mt-3">Dont Have Account? <NavLink className="text-fuchsia-600 font-bold" to="/createAccount">Create Account</NavLink></span>
        <p className="bg-red-600 text-white">{state}</p>
         <button className="bg-fuchsia-600 mt-2 w-3/4 h-10 rounded-sm text-neutral-50 lg:w-1/2" disabled={isPending}> {isPending && <CircularProgress/>}{isPending?"Loging...":"Login"}</button>
     </form>
       </>
    );
}

async function fn(_previousState: unknown, formData: FormData):Promise<string>{
    
    const emailAddress = formData.get('emailAddress');
    const password =  formData.get('password');
    try{
      const response = await instance.post('/auth/login',{emailAddress, password});
      console.log("the response status is:", response.data.message);
      if(response.status===200){
           return "Success";
      }else{
        throw new Error(response.data.message);
      }
    }catch(error){
       return "Unable to Login";
    }
}