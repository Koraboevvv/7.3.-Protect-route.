import React from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'

const Auth = () => {
    const token = "asdasd" // useSelector()
    return token ? <Outlet/> : <Navigate replace to={"/login"}/>
}

export default Auth