
import { FormEvent, useReducer } from "react";
import {  useAppSelector , useAppDispatch} from "../app/reduxHooks";
import { getCreatePostStatus, getCreatePostError , addPost} from '../features/postsSlice';
import CircularProgress from "@mui/joy/CircularProgress/CircularProgress";

export default function CreatePost(){
    return (
        <div className="w-screen h-screen bg-fuchsia-300 p-4 flex flex-col md:flex-row lg:justify-center">
         <CreatePostImg/>
         <CreatePostForm/>
        </div>
    );
}

function CreatePostImg(){
    return (
        <div className="w-full h-1/2 bg-fuchsia-600 rounded-tr-2xl rounded-tl-2xl md:w-1/2 md:h-full md:rounded-bl-2xl md:rounded-br-2xl md:rounded-tr-2xl lg:h-60 lg:w-60 lg:my-auto lg:rounded-full">
            <img src="/public/Blogpostamico.png" alt="Blog Posts Image" className="h-full w-full object-contain"></img>
        </div>
    );
}
function CreatePostForm(){
    const dispatchmethod = useAppDispatch();
    const status = useAppSelector((state)=>getCreatePostStatus(state));
    const errorMessage = useAppSelector((state)=>getCreatePostError(state));
    const [data , dispatch] = useReducer(reducerFunc, {
        title: "",
        description: "",
    });
     function handleChg(value:string, type: string){
        dispatch({type: type, value: value});
     }
    async function handleFormSubmition(e: FormEvent<HTMLFormElement>){
        e.preventDefault();
     const title = data.title;
     const description = data.description;
     if(title===null || title.length===0){
        return "title is required";
     }
     if(description===null || description.length===0){
        return "description is required";
     }
      const date = new Date();
      const creationDate = date.toString();
     dispatchmethod(addPost({title, description,creationDate }));
    }
    return (
        <div className="bg-fuchsia-400 p-2 rounded-bl-2xl rounded-br-2xl md:bg-fuchsia-300 md:w-1/2 md:p-4 md:mt-20 lg:h-1/2 lg:my-auto">
            <form className="w-full lg:w-3/4 lg:border-l-4 lg:pl-10 lg:border-fuchsia-600" onSubmit={(e)=>handleFormSubmition(e)}>
                <h1 className="text-white font-bold md:text-white md:text-2xl">Create Post</h1>
                <input type="text" placeholder="Title" className="outline-none h-10 bg-neutral-200 rounded-lg pl-2 placeholder:text-fuchsia-950 caret-fuchsia-950 block w-9/12 my-2 md:bg-fuchsia-400  lg:w-full" value={data.title} onChange={(e)=>handleChg(e.target.value, 'titleCHG')} name="title" required></input>
                <textarea placeholder="Description" className="outline-none h-40 bg-neutral-200 rounded-lg pl-2 pt-2 placeholder:text-fuchsia-950 caret-fuchsia-950 block w-9/12 my-2 md:bg-fuchsia-400  lg:w-full" value={data.description} onChange={(e)=>handleChg(e.target.value,"descriptionCHG")} name="description" required></textarea>
                {status==="failed" && <p className="bg-red-500 text-white">{errorMessage}</p>}
               <button className="bg-fuchsia-600 text-white p-2 rounded-2xl">{ status==="loading" &&  <CircularProgress/>}Create</button>
            </form>
        </div>
    );
}
function reducerFunc(state: {title: string,description: string }, action: { type: string; value: string; }){
    switch(action.type){
        case "titleCHG": return {
            ...state, 
            title: action.value
        };
        case 'descriptionCHG': return {
            ...state,
            description: action.value
        }
        case "initialStat": return {
            ...state,
            title: "",
            description: "",
        }
        default: return state;
    }
}