import CircularProgress from "@mui/joy/CircularProgress/CircularProgress";

export default function LoadingPage(){
    return (
        <div className="w-screen h-screen flex flex-col items-center">
        <div className="h-full w-full flex flex-col justify-center items-center">
          <CircularProgress/>
        </div>
      </div>
    );
}