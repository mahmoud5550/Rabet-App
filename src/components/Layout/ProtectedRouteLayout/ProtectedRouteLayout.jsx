import React, { useState } from 'react'
import { Navigate } from 'react-router'

export default function ProtectedRouteLayout({ children }) {

    const [isLogin, setIsLogin] = useState(localStorage.getItem("token"))



    return isLogin ? children : <Navigate to={"/login"} />
}
