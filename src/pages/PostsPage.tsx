import { Fragment, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { faFaceLaugh } from "@fortawesome/free-solid-svg-icons";
import { faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { useAppDispatch, useAppSelector } from "../app/reduxHooks";
import { getPosts ,getPostStatus, getThePosts, addReaction} from "../features/postsSlice";
import LoadingPage from "./loadingPage";
import { Link } from "react-router";

export default function PostsPage() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state)=>getPostStatus(state));
  const posts = useAppSelector((state)=>getThePosts(state));
  useEffect(()=>{
    dispatch(getPosts());
  },[]);
  let content;
  if(status==='idel'){
    content = <LoadingPage/>
  }else if(status==='loading'){
    content = <LoadingPage/>
  }else if(status==="succeeded"){
    content = posts.map((postObj)=>{
      return (
        <Fragment key={postObj.id}>
          <Posts postObj={postObj}/>
        </Fragment>
      ); 
    })
  }else if(status==='failed'){
    return <p>{posts.length}</p>
  }

  return (
    <div className="w-screen bg-fuchsia-500 box-border pt-5 pb-5 overflow-hidden">
      <h2 className="font-bold text-2xl text-neutral-50 ml-6 mb-4 text-center">
        Blog Posts
      </h2>
      {content}
    </div>
  );
}
function Posts({ postObj }:{postObj: {
  id: string,
    title: string,
    description: string,
    date: string,
    reactions: {
      likes: number,
      love: number,
      laugh: number,
    },
    uid: string,
}}) {
 const dispatch = useAppDispatch();
 function handleReactions(reactiontype: string, id:string){
  dispatch(addReaction({reactiontype, id}))
 }
  return (
    <div className="bg-fuchsia-100 w-[95%] rounded-xl shadow-lg mx-auto my-4 p-2 sm:w-3/4 lg:w-1/2 hover:bg-fuchsia-100 transition duration-60 group/posts hover:scale-105 hover:my-4 origin-center">
      <div className="flex flex-row justify-around">
        <h2 className="text-fuchsia-600 font-bold text-lg">
          {postObj.title}
        </h2>
        <p className="text-fuchsia-300">{postObj.uid}</p>
      </div>
      <hr className="text-fuchsia-600 h-0.5 w-3/4 my-2 border-1"></hr>
      <div className="border-l-4 border-l-fuchsia-600 bg-neutral-100 p-2 h-1/2 group-hover/posts:bg-fuchsia-300">
        <p className="text-fuchsia-950 ml-1 group-hover/posts:text-neutral-100">
          {postObj.description}
        </p>
      </div>
      <ul className="flex flex-row justify-between items-center">
           <div>
            <button className="ml-2 bg-fuchsia-600 p-1 m-1 text-neutral-50 rounded-lg group-hover/posts:bg-neutral-50 group-hover/posts:text-fuchsia-600" onClick={()=>{
              handleReactions("likes", postObj.id);
            }}><FontAwesomeIcon icon={faThumbsUp} className="text-yellow-300"/>{" "}{postObj.reactions.likes}</button>
            <button className="ml-2 bg-fuchsia-600 p-1 m-1 text-neutral-50 rounded-lg group-hover/posts:bg-neutral-50 group-hover/posts:text-fuchsia-600" onClick={()=>{
              handleReactions("love", postObj.id);
            }}><FontAwesomeIcon icon={faHeart} className="text-red-500"/>{" "}{postObj.reactions.love}</button>
            <button className="ml-2 bg-fuchsia-600 p-1 m-1 text-neutral-50 rounded-lg group-hover/posts:bg-neutral-50 group-hover/posts:text-fuchsia-600" onClick={()=>{
              handleReactions("laugh", postObj.id);
            }}><FontAwesomeIcon icon={faFaceLaugh} className="text-yellow-300"/>{" "}{postObj.reactions.laugh}</button>
           </div>
           <Link  to={`/edit/${postObj.id}`} state={{postObj}} className="text-blue-400 font-bold">Details{" >>"}</Link>
        </ul>
    </div>
  );
}
