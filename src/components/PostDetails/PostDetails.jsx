import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { useParams } from 'react-router'
import { getSinglePost } from '../../Services/PostServices/PostServices'
import PostUi from '../PostUI/PostUi'
import SkeletonUi from '../SkeletonUi/SkeletonUi'


export default function PostDetails() {


    const { id } = useParams()


    let { data } = useQuery({
        queryKey: ['getSinglePost', id],
        queryFn: () => getSinglePost(id),

        select: (data) => data?.data?.post
    })

    console.log(data);

    return <>

        {data ? <PostUi post={data} commentLimit={true} /> : <SkeletonUi />}


    </>
}
