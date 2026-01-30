import React, { useState } from 'react'
import style from './Register.module.css'
import loginImg from '../../assets/loginImg.png'
import { useForm } from 'react-hook-form'
import z, { object } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod/src/zod.js';
import { authRegister } from '../../Services/AuthService/AuthService'
import { Link, useNavigate } from 'react-router'



export default function Register() {

    const [apiError, setApiError] = useState("")
    const [loading, setLoading] = useState(false)
    const [toast, setToast] = useState(false)
    const navigate = useNavigate()


    const schema = z.object({
        name: z.string().min(3, "min length is 3 chars").max(20, "max length is 20 chars"),
        email: z.string().email("Invalid email"),
        password: z.string().regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Weak password must be 8 chars  1 uppercase 1 lowercase & special chars"),
        rePassword: z.string(),
        dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "invalid date")
            .refine((date) => {
                const userDate = new Date(date)
                const now = new Date()
                now.setHours(0, 0, 0, 0)

                return now > userDate
            }, "can't be Future Date"),
        gender: z.enum(["male", "female"]),
    }).refine((object) => {
        return object.password === object.rePassword
    }, {
        message: "pass and re-pass must be matched",
        path: ["rePassword"]
    })

    const { register, handleSubmit, formState } = useForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            rePassword: "",
            dateOfBirth: "",
            gender: "",
        },
        resolver: zodResolver(schema)
    })

    async function handleRegister(values) {
        setLoading(true)
        const response = await authRegister(values)
        if (response.message) {
            setToast(true)
            setTimeout(() => {
                navigate("/login")
            }, 2000);
        } else {
            setApiError(response.error)
            setLoading(false)
        }

    }

    return <>



        <div className=" h-screen flex   items-center">

            <div className="container  relative">

                {toast && <div id="toast-success" className="  flex absolute right-0 bg-green-800 items-center  max-w-sm p-4 text-white  rounded-base shadow-xs w-fit border border-default" role="alert">
                    <div className="inline-flex items-center justify-center shrink-0 w-7 h-7 text-fg-success bg-success-soft rounded">
                        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 11.917 9.724 16.5 19 7.5" /></svg>
                        <span className="sr-only">Check icon</span>
                    </div>
                    <div className="ms-3 text-sm font-normal">Sign Up Successfully</div>
                </div>
                }

                <div className="row md:items-center justify-center ">
                    <div className="w-1/2">

                        <img src={loginImg} className='w-2xl' alt="" />

                    </div>

                    <div className="w-full md:w-1/2">



                        <form onSubmit={handleSubmit(handleRegister)} className=" mx-auto shadow-lg text-white  p-4 rounded-md">
                            <div className="relative z-0 w-full mb-7 group">
                                <input type="text" {...register("name")} id="name" className={` ${formState.errors.name ? " border-red-500 " : "focus:border-brand   "} block py-2.5 px-0 w-full text-sm  bg-transparent border-0 border-b-2 appearance-none  focus:outline-none focus:ring-0  peer`} placeholder=" " />
                                <label htmlFor="name" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Name</label>
                                {formState.errors.name && formState.touchedFields.name && <p className='text-red-500 ' >{formState.errors.name.message}</p>}
                            </div>
                            <div className="relative z-0 w-full mb-7 group">
                                <input type="email" {...register("email")} id="email" className="  block py-2.5 px-0 w-full text-sm  bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
                                <label htmlFor="email" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Email</label>
                                {formState.errors.email && formState.touchedFields.email && <p className='text-red-500 ' >{formState.errors.email.message}</p>}
                            </div>
                            <div className="relative z-0 w-full mb-7 group">
                                <input type="password" {...register("password")} id="password" className="block py-2.5 px-0 w-full text-sm  bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
                                <label htmlFor="password" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Password</label>
                                {formState.errors.password && formState.touchedFields.password && <p className='text-red-500 ' >{formState.errors.password.message}</p>}
                            </div>
                            <div className="relative z-0 w-full mb-7 group">
                                <input type="password" {...register("rePassword")} id="rePassword" className="block py-2.5 px-0 w-full text-sm  bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
                                <label htmlFor="rePassword" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10  peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your rePassword</label>
                                {formState.errors.rePassword && formState.touchedFields.rePassword && <p className='text-red-500 ' >{formState.errors.rePassword.message}</p>}
                            </div>
                            <div className="relative z-0 w-full mb-7 group">
                                <input type="date" {...register("dateOfBirth")} id="dateOfBirth" className="block py-2.5 px-0 w-full text-sm  bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
                                <label htmlFor="dateOfBirth" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-100 top-3 -z-10  peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Date Of Birth</label>
                                {formState.errors.dateOfBirth && formState.touchedFields.dateOfBirth && <p className='text-red-500 ' >{formState.errors.dateOfBirth.message}</p>}
                            </div>
                            <div className="flex gap-3">
                                <div className="flex items-center mb-4">
                                    <input id="male" type="radio" {...register("gender")} value='male' className="w-4 h-4 text-neutral-primary  bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle  border-default appearance-none" defaultChecked />
                                    <label htmlFor="male" className="select-none ms-2 text-sm font-medium ">
                                        Male
                                    </label>
                                </div>
                                <div className="flex items-center mb-4">
                                    <input id="female" type="radio" {...register("gender")} value='female' className="w-4 h-4 text-neutral-primary  bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none" />
                                    <label htmlFor="female" className="select-none ms-2 text-sm font-medium ">
                                        Female
                                    </label>
                                </div>
                                {formState.errors.gender && formState.touchedFields.gender && <p className='text-red-500 ' >{formState.errors.gender.message}</p>}
                            </div>


                            <button type="submit" disabled={loading} className="text-white w-full flex items-center justify-center cursor-pointer transition-all duration-200 bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 active:bg-blue-700 shadow-xs  font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">

                                {loading ?

                                    <svg aria-hidden="true" role="status" class="w-6 h-6 me-2 text-white  animate-spin" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="#E5E7EB" />
                                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentColor" />
                                    </svg> : "Submit"}


                            </button>
                            <p className='text-center mt-3'>If you  have any Account <Link to={"/login"} className='text-sky-400  underline cursor-pointer'> Sign in </Link></p>
                            <div className="text-center">
                                {apiError && <span className='text-red-500 font-medium text-xl text-center  ' > {apiError}</span>}
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </div>



    </>
}
