import { createBrowserRouter, RouterProvider } from "react-router"

import { UsercontextProvider } from "./Context/UserContext";
import ProtectedRouteLayout from "./components/Layout/ProtectedRouteLayout/ProtectedRouteLayout";
import AuthProtectedRoute from "./components/Layout/AuthProtectedRoute/AuthProtectedRoute";
import MainLayout from "./components/Layout/MainLayout/MainLayout";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from "./components/Home/Home";
import Profile from './components/Profile/Profile';
import PostDetails from './components/PostDetails/PostDetails';
import Login from './components/Login/Login';
import Register from "./components/Register/Register";
import Notfound from './components/Notfound/Notfound';
import { Toaster } from "react-hot-toast";




const queryClient = new QueryClient()

export default function App() {


  const route = createBrowserRouter([
    {
      path: "", element: <MainLayout />, children: [
        { index: true, element: <ProtectedRouteLayout><Home /></ProtectedRouteLayout> },
        { path: 'profile', element: <ProtectedRouteLayout><Profile /></ProtectedRouteLayout> },
        { path: 'post-details/:id', element: <ProtectedRouteLayout><PostDetails /></ProtectedRouteLayout> },
        { path: 'login', element: <AuthProtectedRoute><Login /></AuthProtectedRoute> },
        { path: 'register', element: <AuthProtectedRoute><Register /></AuthProtectedRoute> },
        { path: '*', element: <Notfound /> },

      ]
    }
  ])



  return (
    <>
      <UsercontextProvider>

        <QueryClientProvider client={queryClient}>

          <RouterProvider router={route}></RouterProvider>
          <Toaster />
        </QueryClientProvider>

      </UsercontextProvider>
    </>
  )
}

