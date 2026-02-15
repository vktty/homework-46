import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { dataFetcher, HttpMethod, type Post } from "../../services/fetch";

interface PostState {
    items: Post[],
    loading: boolean,
    error: string | null
}

const initialState: PostState = {
    items: [],
    loading: false,
    error: null
}

export const POSTS_ASYNC = 'postsAsync'

export const fetchPostThunk = createAsyncThunk<Post[], void, { rejectValue: string }>(
    `${POSTS_ASYNC}/fetchPost`,
    async (_, thunkAPI) => {
        try {
            const response = await dataFetcher({
                url: 'https://jsonplaceholder.typicode.com/todos?_limit=18',
                method: HttpMethod.GET
            })
            return response
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.message)
        }
    }
)

export const postCreateAsyncThunkSlice = createSlice({
    name: POSTS_ASYNC,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPostThunk.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPostThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchPostThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message as string
            })
    }
})
export default postCreateAsyncThunkSlice.reducer;
