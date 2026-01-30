import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { createPostApi } from '../../Services/PostServices/PostServices';
import toast from 'react-hot-toast';
// import img from '../../assets/loginImg.png'

export default function CreatePostUi() {

    const form = useForm({
        defaultValues: {
            body: '',
            image: '',
        }
    })

    const { register, handleSubmit } = form

    async function handlePost(values) {
        // toast.loading('Post is Creating...')
        console.log(values.body);
        console.log(values.image[0]);

        let myData = new FormData()
        myData.append('body', values.body)
        myData.append('image', values.image[0])

        try {
            const response = await createPostApi(myData)
            console.log(response);
            if (response.message = "success") {
                toast.success("Post Created Successfully", {
                    duration: 3000
                })

            }
        } catch (error) {
            toast.error(error.response.data.error)


        }



    }

    return <>


        <div className="max-w-2xl mx-auto bg-white rounded-xl  shadow-lg p-4 mb-6 overflow-hidden">

            <form onSubmit={handleSubmit(handlePost)} >

                <textarea {...register('body')} className='w-full p-4  resize-none  rounded-xl  border-2 focus:outline-none focus:ring-0 focus:border-blue-300 transition ' placeholder="create post , what's on your mind " rows={4}></textarea>

                {/* <div className="relative border rounded my-2 w-full">
                    <img src={img} className='w-xl ' alt="" />
                    <i className="fa-solid fa-xmark cursor-pointer hover:text-red-500 transition absolute top-5 end-2 fa-xl"></i>
                </div> */}
                <div className="flex justify-between items-center">
                    <label htmlFor="file">
                        <input {...register('image')} type='file' id='file' className='hidden'  ></input>
                        <i className="cursor-pointer  fa-solid fa-file-image fa-2xl hover:text-blue-400 transition "  ></i>
                    </label>



                    <button type='submit' className='px-4 py-2 text-lg text-white rounded-xl bg-blue-500 active:bg-blue-400 cursor-pointer '>
                        post
                    </button>
                </div>
            </form>


        </div>

    </>
}
