import PostUi from '../PostUI/PostUi'
import SkeletonUi from '../SkeletonUi/SkeletonUi'
import { AllPosts } from '../../Services/PostServices/PostServices';
import { useQuery } from '@tanstack/react-query';
import networkError from '../../assets/network-error.png-5966930.png'
import CreatePostUi from './../PostUI/CreatePostUi';

export default function Home() {


    const { data, isError, error, isLoading } = useQuery({
        queryKey: ["getPosts"],
        queryFn: AllPosts,
        retry: 1,

        refetchOnMount: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: true,



        select: (data) => data?.data?.posts
    })



    return <>

        {isError && <h1 className='text-2xl flex flex-col items-center justify-center text-red-500 text-center '>
            {error.message}
            <img src={networkError} className='w-[100]' alt="" />
        </h1>}


        <CreatePostUi />

        {isLoading ? <div className=""><SkeletonUi /> <SkeletonUi /></div> : data.reverse()?.map((post) => {
            return <PostUi post={post} key={post.id} commentLimit={false} />
        })}
    </>
}
