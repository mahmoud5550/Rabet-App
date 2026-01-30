import React, { useState } from 'react'
import { Navigate } from 'react-router'

export default function AuthProtectedRoute({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('token'))

    return !isLoggedIn ? children : <Navigate to={"/"} />
}
