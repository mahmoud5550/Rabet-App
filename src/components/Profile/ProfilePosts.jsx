import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { getUserPosts } from '../../Services/ProfileServices/ProfileServices'
import PostUi from '../PostUI/PostUi';
import toast from 'react-hot-toast';

export default function ProfilePosts({ id }) {

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['profilePosts', id],
        queryFn: () => getUserPosts(id),
        select: (data) => data?.posts
    })


    console.log(data);
    if (isLoading) {
        return <div className='text-center text-gray-500'>loading...</div>
    }

    if (isError) {
        console.error("Error fetching profile posts:", error);
        return <div className='text-center text-red-500'>Error fetching posts</div>
    }


    return <>

        <div className="max-w-2xl mx-auto  rounded-xl p-4 mb-6 overflow-hidden">

            {data?.length > 0 ? data.map(post => <PostUi key={post._id} post={post} />) : <div className='text-center text-gray-500'>No posts to show</div>}
        </div>
    </>
}
