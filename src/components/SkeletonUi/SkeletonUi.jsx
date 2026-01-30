import React from 'react'

export default function SkeletonUi() {
    return <>

        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-4 mb-6 animate-pulse">

            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-300 rounded-full" />
                <div className="flex-1">
                    <div className="h-4 bg-gray-300 rounded w-32 mb-2" />
                    <div className="h-3 bg-gray-200 rounded w-20" />
                </div>
            </div>

            {/* Content */}
            <div className="mt-4 space-y-2">
                <div className="h-4 bg-gray-300 rounded w-full" />
                <div className="h-4 bg-gray-300 rounded w-5/6" />
                <div className="h-4 bg-gray-300 rounded w-2/3" />
            </div>

            {/* Image */}
            <div className="mt-4 h-56 bg-gray-300 rounded-lg" />

            {/* Actions */}
            <div className="mt-4 flex justify-between">
                <div className="h-4 bg-gray-300 rounded w-16" />
                <div className="h-4 bg-gray-300 rounded w-20" />
                <div className="h-4 bg-gray-300 rounded w-16" />
            </div>

        </div>

    </>
}
