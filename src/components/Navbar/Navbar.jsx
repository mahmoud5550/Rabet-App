import React, { useContext } from 'react'
import style from './Navbar.module.css'
import { Link, Navigate, useNavigate } from 'react-router'
import { UserContext } from '../../Context/UserContext'
import logo from '../../assets/logo.png'
import placeholder from '../../assets/img-placeholder.png'

import { getUserProfile } from '../../Services/ProfileServices/ProfileServices'
import { useQuery } from '@tanstack/react-query'



export default function Navbar() {
    const navigate = useNavigate()

    const { login, setLogin } = useContext(UserContext)

    function signOut() {
        localStorage.removeItem("token")
        setLogin(null)
        navigate("/login")
    }


    const { data, isLoading } = useQuery({
        queryKey: ["userProfile"],
        queryFn: getUserProfile,

        select: (data) => data?.user
    })

    return (
        <div>


            <nav className="bg-neutral-primary fixed w-full z-20 top-0 start-0 border-b border-default">
                <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
                    <Link to="/" className="flex items-center  rtl:space-x-reverse">
                        <img src={logo} width={50} alt="" />
                        <span className=" text-xl text-heading font-semibold ">Rabet</span>
                    </Link>


                    {login ? <div className="  flex gap-2 items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse  ">
                        <button type="button" className="flex text-sm bg-neutral-primary rounded-full md:me-0 focus:ring-4 focus:ring-neutral-tertiary cursor-pointer " id="user-menu-button" aria-expanded="false" data-dropdown-toggle="user-dropdown" data-dropdown-placement="bottom">
                            <span className="sr-only ">Open user menu</span>
                            {isLoading ? <img className="w-8 h-8 rounded-full" src={placeholder} alt="user photo" /> : <img className="w-8 h-8 rounded-full" src={data?.photo} alt="user photo" />}
                        </button>
                        {/* Dropdown menu */}
                        <div className="z-50 hidden bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44 " id="user-dropdown">
                            <div className="px-4 py-3 text-sm border-b border-default">
                                <span className="block text-heading font-medium">{data?.name}</span>
                                <span className="block text-body truncate">{data?.email}</span>
                            </div>


                            <ul className="p-2 text-sm text-body font-medium" aria-labelledby="user-menu-button">
                                <li>
                                    <Link to="profile" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Profile</Link>
                                </li>
                                <li>
                                    <span onClick={signOut} className=" cursor-pointer inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Sign out</span>
                                </li>

                            </ul>
                        </div>



                    </div> : <ul className='flex gap-3'>
                        <li>
                            <Link to="login" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Login</Link>
                        </li>
                        <li>
                            <Link to="register" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Register</Link>
                        </li>
                    </ul>}


                </div>
            </nav>


        </div>
    )
}
