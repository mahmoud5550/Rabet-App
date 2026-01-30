import React from 'react'
import { Link } from 'react-router'

export default function PostBody({ body, image, comments, id }) {
    return <>

        <div className="mt-3 text-gray-800">
            <p>
                {body}
            </p>
        </div>
        <div className="mt-3 rounded-lg overflow-hidden">
            {image && <img
                src={image}
                alt={body}
                className="w-full h-[450px] object-cover"
            />}
        </div>



        <div className="flex justify-between">
            <span> <span className='-me-2'>👍</span>❤️12</span>
            <Link to={'/post-details/' + id}><span> {comments} comments</span></Link>
        </div>

    </>
}
