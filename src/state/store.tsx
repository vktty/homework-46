import { configureStore } from "@reduxjs/toolkit";
import { POSTS_ASYNC, postCreateAsyncThunkSlice } from './post/postAsyncThunk'

export const store = configureStore({
    reducer: {
        [POSTS_ASYNC]: postCreateAsyncThunkSlice.reducer,
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AddDispatch = typeof store.dispatch