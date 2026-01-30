import React, { useState } from 'react'
import PostBody from './PostBody';
import PostHeader from './PostHeader';
import Comment from './Comment';
import PostFooter from './PostFooter';
import { getComment } from '../../Services/PostServices/PostServices';


export default function PostUi({ post, commentLimit }) {

    const [commentContent, setCommentContent] = useState('')
    const [comments, setComments] = useState(post?.comments)
    const [loading, setLoading] = useState(false)



    async function handleCreateComment(e) {
        e.preventDefault()

        setLoading(true)
        const response = await getComment(commentContent, post.id)
        if (response?.message) {
            setComments(response.comments)
        }

        setLoading(false)
        setCommentContent('')

    }





    return <>


        <div className="max-w-2xl mx-auto bg-[rgba(231,233,235,0.59)] rounded-xl  shadow-xl p-4 mb-6 overflow-hidden">

            <PostHeader name={post?.user?.name} date={post?.createdAt} photo={post?.user?.photo} />

            {/* Content */}
            <PostBody id={post?.id} image={post?.image} body={post?.body} comments={comments?.length} />


            {/* Divider */}
            <hr className="mb-2" />

            {/* Actions */}
            <PostFooter />

            <form onSubmit={handleCreateComment} className="max-w mx-auto">
                <label htmlFor="comment" className="block mb-2.5 text-sm font-medium text-heading sr-only "></label>
                <div className="relative">

                    <input value={commentContent} onChange={(e) => setCommentContent(e.target.value)} type="text" id="comment" className="block w-full p-3   bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base   shadow-xs placeholder:text-body" placeholder="comment..." required />
                    <button disabled={commentContent.length < 2 || loading} type="submit" className="flex items-center gap-2 absolute end-1.5 bottom-1.5 text-white bg-brand  box-border border border-transparent focus:ring-4  active:bg-blue-500 cursor-pointer shadow-xs font-medium leading-5 rounded text-xs px-3 py-1.5 focus:outline-none">


                        {loading ?
                            <svg aria-hidden="true" role="status" className="w-5 h-5 text-white  animate-spin" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="#E5E7EB" />
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentColor" />
                            </svg>
                            : "comment"

                        }



                    </button>
                </div>
            </form>
            {/* {comment} */}
            {comments?.length > 0 && commentLimit
                ? comments?.map((comment) => (
                    <div key={comment?._id} className="p-2 bg-gray-300 -m-4 -mb-6 my-1">
                        <Comment
                            name={comment?.commentCreator?.name || "Unknown"}
                            photo={comment?.commentCreator?.photo || imgPlaceholder}
                            date={comment?.createdAt}
                            content={comment?.content}
                        />
                    </div>
                ))
                : comments?.length > 0 ? (
                    <div className="p-2 bg-gray-300 -m-4 -mb-6 my-1">
                        <Comment
                            name={comments[0]?.commentCreator?.name || "Unknown"}
                            photo={comments[0]?.commentCreator?.photo || imgPlaceholder}
                            date={comments[0]?.createdAt || new Date().toISOString()}
                            content={comments[0]?.content || ""}
                        />
                    </div>
                ) : (
                    <p className="text-gray-500 p-2">No comments yet</p>
                )
            }

        </div>

    </>
}
