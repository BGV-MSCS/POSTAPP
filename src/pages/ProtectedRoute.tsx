import { useEffect, useState } from "react";
import { instance } from "./axiosInstance";
import { Navigate } from "react-router";
import { CircularProgress } from "@mui/joy";

export default function ProtectedRoute({ children }:{children:React.ReactNode}) {
  const [isLoggedIn, setIsLoggedIn] = useState<null | boolean>(null);
  useEffect(() => {
    async function getUser() {
      try {
        const resonse = await instance.get("/isLoggedIn");
        if (resonse.status === 200) {
          setIsLoggedIn(true);
        } else {
          setIsLoggedIn(false);
        }
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        setIsLoggedIn(false);
      }
    }
    getUser();
  }, []);

  if (isLoggedIn === null) {
    return (
      <div className="w-screen h-screen flex flex-col items-center">
        <div className="h-full w-full flex flex-col justify-center items-center">
          <CircularProgress/>
        </div>
      </div>
    );
  }

  return (
    <>
      {isLoggedIn === true ? children : <Navigate to="/login" replace={true} />}
    </>
  );
}
