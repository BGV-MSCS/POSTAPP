import { configureStore } from "@reduxjs/toolkit";
import postsSlice  from "../features/postsSlice";
import type { Action, ThunkAction } from "@reduxjs/toolkit";
import userSlice from "../features/userSlice";

export const store = configureStore({
    reducer: {
        posts: postsSlice,
        user: userSlice,
    }
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
export type AppThunk<ThunkReturnType = void> = ThunkAction<ThunkReturnType,RootState,unknown,Action>