
import React from 'react'
import { Link } from 'react-router';

export default function PostFooter() {
    return <>


        <div className="flex items-center justify-between text-gray-500 text-sm">

            <div className="relative group">

                {/* Like button */}
                <button className="flex cursor-pointer items-center  px-3 py-2 rounded-lg hover:bg-gray-100">
                    👍 Like
                </button>

                {/* Reactions popup */}
                <div className="absolute -top-8 left-0 hidden group-hover:flex gap-2 bg-white shadow-lg rounded-full px-3 py-2 transition">
                    <span className="cursor-pointer hover:scale-125 transition">👍</span>
                    <span className="cursor-pointer hover:scale-125 transition">❤️</span>
                    <span className="cursor-pointer hover:scale-125 transition">😂</span>
                    <span className="cursor-pointer hover:scale-125 transition">😮</span>
                    <span className="cursor-pointer hover:scale-125 transition">😢</span>
                    <span className="cursor-pointer hover:scale-125 transition">😡</span>
                </div>

            </div>

            <button className="flex items-center gap-1 hover:text-blue-600">
                💬 Comments
            </button>

            <button className="flex items-center gap-1 hover:text-purple-600">
                🔁 Share
            </button>


        </div>

    </>
}
