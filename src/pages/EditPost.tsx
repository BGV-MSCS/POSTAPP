import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { FormEvent, useEffect, useReducer, useState } from "react";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { instance } from "./axiosInstance";
import { useLocation, useParams } from "react-router";
import { getEditPostMessage ,getEditPostStatus , editPosts, seteditPoststatus} from "../features/postsSlice";
import { useAppDispatch, useAppSelector } from "../app/reduxHooks";
import { CircularProgress } from "@mui/joy";

export default function EditPost(){
    const locator = useLocation();
    const postObj = locator.state?.postObj;
    const [edit, setEdit] = useState(false);
    const { id } = useParams();
    const[progress, setProgress] = useState(false);
    const [errormMessage, setErrorMessage] = useState(false);
    async function EditPost(){
        try{
            setProgress(true);
            const response = await instance.get(`/posts/canedit/${id}`,{headers: {"Content-Type": "application/json"}, withCredentials: true});
            if(response.status===200){
                setProgress(false);
                setEdit(true);
            }else{
                setErrorMessage(true);
                setProgress(false);
                setEdit(false);
            }
           }catch{
            setErrorMessage(true);
            setProgress(false);
            setEdit(false);
           }
           await new Promise(resolve => setTimeout(resolve, 3000));
           setErrorMessage(false);
    }
   
    return (
        <div className="bg-fuchsia-600 p-9 flex flex-col justify-center h-screen lg:items-center">
            <div className="h-3/4 bg-white rounded-2xl flex flex-col items-center p-2 shadow-2xl md:w-9/12 lg:w-4/12 lg:h-5/6">
            <div className="h-3 w-full flex justify-end shadow-2xl">
                <button onClick={EditPost}><FontAwesomeIcon icon={faPenToSquare} className="text-fuchsia-600 text-2xl" /></button>
            </div>
            <EditPostImage/>
            <PostsFormD edit={edit} data={postObj} progress={progress} errorMessage = {errormMessage} click={setEdit}/>
            </div>
            
        </div>
    );
} 
function EditPostImage(){
    return <div className="h-30 w-30 bg-fuchsia-600 rounded-full shadow-2xl">
    <img src="/public/Blogpostamico.png" alt="EditBlogPost" className="object-contain h-full w-full"></img>
    </div>
}

type PostProps = {
    edit: boolean;
    progress: boolean;
    errorMessage: boolean;
    click: React.Dispatch<React.SetStateAction<boolean>>;
    data: {
      id: string;
      title: string;
      description: string;
      date: string;
      reactions: {
        likes: number;
        love: number;
        laugh: number;
      };
      uid: string;
    };
  };
function PostsFormD({edit, data, progress,errorMessage, click}:PostProps){
    const [values , dispatch] = useReducer(reducerFunc, {
        title: data.title,
        description: data.description,
    });
    const dispatchSave = useAppDispatch();
    const status = useAppSelector((state)=>getEditPostStatus(state));
    const message = useAppSelector(state=>getEditPostMessage(state));
    function handleChg(value:string, type: string){
        dispatch({type: type, value: value});
     }
     function handleSave(e: FormEvent<HTMLFormElement>){
        e.preventDefault();
        dispatchSave(editPosts({title: values.title, description: values.description, id: data.id}));
        click(false);
     }
     useEffect(()=>{
        if(status==="succeeded"){
            setTimeout(()=>{
                dispatchSave(seteditPoststatus());
            }, 3000);
        }
     });
    return (
        <form className="w-full flex flex-col items-center mt-5" onSubmit={(e)=>handleSave(e)}>
                <input type="text" placeholder="Title" className="outline-none h-10 bg-fuchsia-200 rounded-lg pl-2 placeholder:text-fuchsia-950 caret-fuchsia-950 block w-9/12 my-2 " disabled={!edit} value={values.title} onChange={(e)=>handleChg(e.target.value, "titleCHG")}></input>
                <textarea placeholder="Description" className="outline-none h-40 bg-fuchsia-200 rounded-lg pl-2 pt-2 placeholder:text-fuchsia-950 caret-fuchsia-950 block w-9/12 my-2 " disabled={!edit} value={values.description} onChange={(e)=>handleChg(e.target.value, "descriptionCHG")}></textarea>
                {progress  && <CircularProgress/>}
                {errorMessage && <p className="bg-red-600 text-white p-2">You Dont have access to edit this post</p>}
                {edit && <button className="bg-fuchsia-600 px-10 py-2 rounded-lg text-white my-2 shadow-2xl">Save</button>}
                {status==="loading" && <div className="flex flex-row">Saving <p className="animate-ping">.</p><p className="animate-ping">.</p><p className="animate-ping">.</p><p className="animate-ping">.</p></div>}
                {status==="failed" && <p className="bg-red-600 text-white">{message}</p>}
                {status==="succeeded" && <p className="bg-green-500 text-white p-1 w-full">Post Updated</p>}
    </form>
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
