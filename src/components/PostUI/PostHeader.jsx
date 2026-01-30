import { useState } from 'react'

export default function PostHeader({ name, date, photo }) {
    const [open, setOpen] = useState(false);

    return <>


        {/* Header */}
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <img
                    src={photo}
                    alt="user"
                    className="w-10 h-10 rounded-full"
                />
                <div className=''>
                    <p className="font-semibold text-gray-800">{name}</p>
                    <div className="flex gap-3">
                        <p className="text-sm text-gray-500">{date?.split("T")[0]}</p>
                        <p className="text-sm text-gray-500">at {date?.split("T")[1].split(".")[0]}</p>
                    </div>
                </div>
            </div>

            <div className="relative">
                {/* Icon */}
                <button
                    onClick={(e) => { setOpen(!open) }} className="text-gray-400  hover:text-gray-600 text-2xl cursor-pointer" >
                    ⋮
                </button>

                {/* Dropdown */}
                {open && (
                    <>
                        <div
                            onClick={() => setOpen(false)}
                            className="fixed inset-0 z-0"
                        ></div>

                        <div className="absolute right-0 mt-0.5 w-35 bg-white border rounded-lg shadow-lg z-10">
                            <button className="block w-full text-left px-4 py-1 hover:bg-gray-100">
                                Edit
                            </button>
                            <button className="block w-full text-left px-4 py-1 hover:bg-gray-100 text-red-500">
                                Delete
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>




    </>
}
