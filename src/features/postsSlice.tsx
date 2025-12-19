import { createSlice } from "@reduxjs/toolkit";
import { PostsInitialState } from "../app/app.types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { instance } from "../pages/axiosInstance";
import axios from "axios";

const initialState:PostsInitialState = {
   posts: [],
   status: "idel",
   createPostStatus: "idel",
   createPostError: "",
   editPoststatus: "idel",
   editPostmessage: "",
}

export const getPosts = createAsyncThunk('posts/getPosts', async (_, { dispatch,rejectWithValue }) => {
    dispatch(setInitialStatus());
    try {
      const response = await instance.get('/posts/post', {
        headers: { 'Content-Type': "application/json" },
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
        console.log("error is:", (error as Error).message);
      return rejectWithValue((error as Error).message);
    }
  });
export const addPost = createAsyncThunk(
  'posts/createPost',
  async( { title, description, creationDate }:{title: string, description:string,creationDate:string},{rejectWithValue, dispatch})=>{
     dispatch(setInitialPostCreationStatus());  
     dispatch(setcreatePostErrorInitialState());
    try{
     
        const response = await instance.post('/posts/createPost',{
          title, description, creationDate
        }, {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        });
        return response.data;
      }catch(error){
        if (axios.isAxiosError(error)) {
          dispatch(setCreatePostErrorMessage(error.response?.data?.message));
          return rejectWithValue(error.response?.data?.message || "An error occurred");
        }
        dispatch(setCreatePostErrorMessage("An unknown error occurred"));
        return rejectWithValue("An unknown error occurred");
      }
  }
);

export const addReaction = createAsyncThunk(
  'posts/addReaction',
  async({reactiontype, id}: {reactiontype: string, id:string},{dispatch})=>{
     dispatch(setReactiontoPost({reactiontype, id})); 
    try{
        const response = await instance.patch("/posts/reaction", {reactiontype, id}, {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        });
        if(response.status===200){
          return ;
        }else{
          throw new Error("Something went wrong white reacting: line:67");
        }
     }catch {
       return {reactiontype, id};
     }
  }
);


export const editPosts = createAsyncThunk(
  'posts/editPosts',
  async({title,description, id}:{title: string, description: string, id:string},{rejectWithValue})=>{
     try{
         const response = await instance.patch("/posts/editPost",{title,description,id},{
          headers: {
            "Content-Type": "application/json"
          },
          withCredentials: true,
        }); 
        console.log("the response is:", response.status);
        if(response.status===200){
          return {title,description, id};
        }else{
          throw new Error("Cont edit post line 94: posts Slice")
        }
     }catch (error){
        return rejectWithValue((error as Error).message);
     }
  }
);

export const postsSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {
         setInitialStatus: (state)=>{
            state.status = "idel";
         },
         setInitialPostCreationStatus: (state)=>{
          state.status = "idel";
         },
         setcreatePostErrorInitialState: (state)=>{
          state.createPostError = "";
         },
         setCreatePostErrorMessage: (state,action)=>{
          state.createPostError = action.payload;
         },
         setReactiontoPost: (state,action)=>{
          state.posts = state.posts.map(object=>{
            if(object.id===action.payload.id){
                 const pos = {
                   ...object,
                   reactions: {
                     ...object.reactions
                   }
                 }
                 switch(action.payload.reactiontype){
                   case "love": pos.reactions.love = object.reactions.love + 1;
                   break;
                   case "laugh": pos.reactions.laugh = object.reactions.laugh + 1;
                   break;
                   case "likes": pos.reactions.likes = object.reactions.likes + 1;
                   break;
                  }
                  return pos;
            }else{
             return object;
            }
         });
         },
        seteditPoststatus: (state)=>{
          state.editPoststatus = "idel";
        } ,
        seteditPostmessage: (state,action)=>{
          state.editPostmessage = action.payload;
        }
    },
    extraReducers: (builder)=>{
        builder
        .addCase(getPosts.pending, (state)=>{
            state.status = "loading";
        })
        .addCase(getPosts.rejected, (state,action)=>{
            state.status = "failed";
            console.log(action.error.message);
        })
        .addCase(getPosts.fulfilled, (state,action)=>{
            state.status = "succeeded";
            state.posts = action.payload.reverse();
        })
        .addCase(addPost.pending, (state)=>{
           state.createPostStatus = "loading";
        })
        .addCase(addPost.rejected, (state, action)=>{
          state.createPostStatus = "failed";
          state.createPostError = action.payload as string;
        })
        .addCase(addPost.fulfilled, (state)=>{
          state.createPostStatus = "succeeded";
        })
        .addCase(addReaction.rejected,(state,action)=>{
         if(!action.payload) return;
         const payload = action.payload as { id: string; reactiontype: string};
          state.posts = state.posts.map(object=>{
            if(object.id===payload.id){
                 const pos = {
                   ...object,
                   reactions: {
                     ...object.reactions
                   }
                 }
                 switch(payload.reactiontype){
                   case "love": pos.reactions.love = object.reactions.love - 1;
                   break;
                   case "laugh": pos.reactions.laugh = object.reactions.laugh - 1;
                   break;
                   case "likes": pos.reactions.likes = object.reactions.likes - 1;
                   break;
                  }
                  return pos;
            }else{
             return object;
            }
         });
        })
        .addCase(editPosts.pending, (state)=>{
          state.editPoststatus = "loading";
        })
        .addCase(editPosts.fulfilled,(state)=>{
           state.editPoststatus = "succeeded";
        })
        .addCase(editPosts.rejected, (state)=>{
          state.editPoststatus = "failed";
          state.editPostmessage = "Con't edit the post";
        })

    },
    selectors: {
        getThePosts: (state)=>{
            return state.posts;
        },
        getPostStatus: (state)=>state.status,
        getCreatePostStatus: (state)=>state.createPostStatus,
        getCreatePostError: (state)=>state.createPostError,
        getEditPostStatus: (state)=>state.editPoststatus,
        getEditPostMessage: (state)=>state.editPostmessage,
    } 
});

export const { getThePosts ,getPostStatus, getCreatePostStatus, getCreatePostError, getEditPostStatus,getEditPostMessage} = postsSlice.selectors;
export const { setInitialStatus , setInitialPostCreationStatus, setcreatePostErrorInitialState, setCreatePostErrorMessage, setReactiontoPost, seteditPoststatus,seteditPostmessage} = postsSlice.actions;

export default postsSlice.reducer;