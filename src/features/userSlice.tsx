import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { User } from "../app/app.types";
import { instance } from "../pages/axiosInstance";

const initialState: User = {
    userName: "",
    status: "idel",
}

export const getLoggedUser = createAsyncThunk(
    'user/getLoggedUser',
    async(_,{dispatch, rejectWithValue})=>{
        dispatch(setInitialState());
        try{
            const response = await instance.get("/auth/loggedUser");
            return response.data.message;
        }catch(error){
            console.log("user Slice.ts line 19: Error Message:", (error as Error).message);
            return rejectWithValue((error as Error).message);
        }
    }
)

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setInitialState: (state)=>{
            state.status = "idel";
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(getLoggedUser.pending, (state)=>{
            state.status = "loading";
        })
        .addCase(getLoggedUser.fulfilled, (state,action)=>{
            state.status = "succeeded";
            state.userName = action.payload;
        })
        .addCase(getLoggedUser.rejected, (state)=>{
           state.status = "failed";
        });
    },
    selectors: {
        getTheUserStatus: (state)=>{
            return state.status;
        },
        getTheUserName: (state)=>{
            return state.userName;
        }
    }
});

export const { setInitialState } = userSlice.actions;
export const { getTheUserStatus, getTheUserName} = userSlice.selectors;
export default userSlice.reducer;