import { Navigate, Outlet } from "react-router-dom";
import MenuBar from "../Components/MenuBar";
import { useEffect } from "react";

export default function DashBoardLayout(){

    const isAuthenticated=sessionStorage.getItem("JWT")

    return (isAuthenticated?<div>
        <MenuBar/>
        <Outlet/>
    </div>:<Navigate to="/login" replace/>)
}