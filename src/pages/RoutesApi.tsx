import { useRoutes } from "react-router";
import LoginPage from "./LoginPage";
import SignInPage from "./SignInPage";
import NavBar from "./NavBar";
import PostsPage from "./PostsPage";
import CreatePost from "./CreatePost";
import ProtectedRoute from "./ProtectedRoute";
import ErrorPage from "./ErrorPage";
import { ErrorBoundary } from "react-error-boundary";
import EditPost from "./EditPost";

export default function RoutesApi(){
    const routes = useRoutes([
        {path: "/login",element: <LoginPage/>},
        {path: "/createAccount", element: <SignInPage/>},
        {path: "/", element: <ProtectedRoute> <NavBar/></ProtectedRoute>, children:[
            {index: true, element:<PostsPage/>},
            { path: "posts", element: <PostsPage />},
            {path: "createPost", element:<CreatePost/>},
            {path: "/edit/:id", element: <EditPost/>},
        ]},
        
        {path: "/error", element: <ErrorPage/>}
    ]);
    return (
        <div>
           <ErrorBoundary fallback={<ErrorPage/>}>
           {routes}
           </ErrorBoundary>
        </div>
    );
}