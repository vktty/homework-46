import { useDispatch, useSelector } from "react-redux"

import type { RootState, AddDispatch } from "../state/store"
import { fetchPostThunk, POSTS_ASYNC } from "../state/post/postAsyncThunk"
import { useEffect } from "react"

export const Posts = () => {
    const dispatch = useDispatch<AddDispatch>()
    const { items: data, loading: isLoading, error } = useSelector((state: RootState) => state[POSTS_ASYNC])

    useEffect(() => {
        dispatch(fetchPostThunk())
    }, [dispatch])


    const posts = data?.map(post => (
        <div className='post' key={post.id}>
            <h3>Title: {post.title}</h3>
            <div>UserId: {post.userId}</div>
            <div>Status: {post.completed ? 'Completed' : 'Not completed'}</div>
        </div>
    ))


    return (
        <>
            {!isLoading && data?.length === 0 && <div>{JSON.stringify(error)}</div>}

            {isLoading ? (<div>Loading...</div>) : (
                <div className='container'>
                    {posts}
                </div>
            )}
        </>
    )
}


