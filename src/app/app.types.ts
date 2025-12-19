export type Children = React.ReactNode;
export interface Reaction{
    likes: number,
    love: number,
    laugh: number,
}
type Poststatus = "idel"|"loading" | "succeeded" | "failed";
type createPostStatus = "idel" | "loading" | "succeeded" | "failed";
type EditPostStatus = "idel" | "loading" | "succeeded" | "failed";

export interface Post{
        id: string,
        title: string,
        description: string,
        date: string,
        reactions: Reaction,
        uid: string,
         
}

export interface PostsInitialState{
    posts: Post[],
    status: Poststatus,
    createPostStatus: createPostStatus,
    createPostError: string,
    editPoststatus: EditPostStatus,
    editPostmessage: string,
}

export interface User{
    userName: string,
    status: "idel" | "loading"|"succeeded"|"failed"
}