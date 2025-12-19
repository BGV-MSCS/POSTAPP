/* eslint-disable no-unused-vars */
import { ChangeEvent, FormEvent, startTransition ,  useActionState,useState } from "react";
import {NavLink} from "react-router";
import { useNavigate  } from "react-router";
import axios from "axios";


export default function SignInPage(){
    return (
        <div className="bg-fuchsia-300 h-screen w-screen flex flex-col md:flex-row">
            <SignInPhoto/>
            <SignInForm/>
        </div>
    );
}

function SignInPhoto(){
    return (
        <div className="bg-fuchsia-600 h-1/2 w-full md:h-full">
            <img src="/public/createAccount.png" alt="SignUpPage" className="h-full w-full object-contain"></img>
        </div>
    );
}

function SignInForm(){
    const [data, setData] = useState({
        firstName: "",
        lastName: "",
        emailAddress:"",
        password: "",
    });
    function handleEmail(e: ChangeEvent<HTMLInputElement>){
        setData({
            ...data,
            emailAddress: e.target.value,
        })
    }
    function hadleFirstNameCHG(e: ChangeEvent<HTMLInputElement>){
        setData({
            ...data,
            firstName: e.target.value,
        });
    }
    function handleLadtNameCHG(e: ChangeEvent<HTMLInputElement>){
        setData({
            ...data,
            lastName: e.target.value,
        });
    }
    function handlePasswordCHG(e: ChangeEvent<HTMLInputElement>){
        setData({
            ...data,
            password: e.target.value,
        });
    }
    const navigate = useNavigate();
    const [state, formAction, isPending] = useActionState(fn,"");
     function handleCreateAccount(e: FormEvent<HTMLFormElement>){
      e.preventDefault();
       startTransition(()=>{
          formAction(new FormData(e.currentTarget));
       });
       setData({
        ...data,
        firstName: "",
        lastName: "",
        emailAddress: "",
        password: "",
       });
       setTimeout(() => {
        window.location.reload();
      }, 3000);
    }
    if(state==="AccountCreated"){
     navigate('/login', {replace: true});
    }
    return (
        <form className="h-1/2 w-full flex flex-col items-center mt-2 md:h-full md:mt-0 md:justify-center" onSubmit={(e)=>handleCreateAccount(e)}>
            <h1 className="text-neutral-50 font-bold text-2xl">Create an Account</h1>
            <div className="w-4/5  sm:w-1/2 flex flex-row mt-2 mb-3 lg:w-1/2">
            <input className="pl-2 h-10 w-1/2 bg-fuchsia-400 placeholder:text-neutral-50 rounded-lg outline-none caret-white text-white" placeholder="first name" type="text" disabled={isPending}  name="firstName" onChange={(e)=>hadleFirstNameCHG(e)} value={data.firstName} autoComplete="off"></input>
            <input className="pl-2 h-10 w-1/2 bg-fuchsia-400 placeholder:text-neutral-50 rounded-lg outline-none caret-white ml-5 text-white" placeholder="last name" type="text" disabled={isPending} required name="lastName" onChange={(e)=>handleLadtNameCHG(e)} value={data.lastName} autoComplete="off"></input>
            </div>
            <input className="pl-2 h-10 w-4/5 sm:w-1/2 bg-fuchsia-400 placeholder:text-neutral-50 rounded-lg outline-none caret-white lg:w-1/2 text-white" placeholder="email" type="email" required disabled={isPending} name="emailAddress" onChange={(e)=>handleEmail(e)} value={data.emailAddress} autoComplete="off"></input>
            <input className="pl-2 h-10 w-4/5 sm:w-1/2 bg-fuchsia-400 placeholder:text-neutral-50 rounded-lg outline-none caret-white mt-3 lg:w-1/2 text-white" placeholder="password" type="password" required disabled={isPending} name="password" onChange={(e)=>handlePasswordCHG(e)} value={data.password} autoComplete="off"></input>
            <span className="text-neutral-50 my-2">Already have account? <NavLink className="text-fuchsia-600 font-bold" to="/login">Login</NavLink></span>
            <button className="bg-fuchsia-600 h-10 w-1/2 text-neutral-50 transition duration-300 hover:text-fuchsia-600 hover:bg-neutral-50 rounded-lg px-2 lg:w-1/3" disabled={isPending}>Create Account</button>
            {state===""?<></>:<p className="bg-red-600 text-white mt-2 w-1/2 p-1 text-center">{state}</p>}
        </form>
    );
}
async function fn(previosState:unknown, formData:FormData):Promise<string>{
    const firstName = formData.get('firstName') as string | null;
    const lastName = formData.get('lastName') as string | null;
   const emailAddress = formData.get("emailAddress") as string | null;
   const password = formData.get('password') as string | null;
   if(firstName===null||firstName.length===0){
     return "firstname required";
    }
   if(lastName===undefined||lastName===null||lastName.length===0){
    return "lastname required";
   }
   if(emailAddress === undefined || emailAddress===null || emailAddress.length===0){
    return 'emailaddress required';
   }
   if(password === undefined || password===null || password.length ===0){
    return "password required";
   }
    try{
        const response = await axios.post('http://localhost:2345/auth/createAccount',{firstName, lastName, emailAddress, password}, {headers: { "Content-Type":"application/json"}});
        if(response.status===200){
           return response.data?.message;
        }else{
            throw new Error(response.data.message); 
        }
    }catch(error){
        if (axios.isAxiosError(error) && error.response?.data?.message) {
            return error.response.data.message;
          }
          return "Unable to create Account";
    }
}