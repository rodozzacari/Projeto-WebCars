import { Header } from "../header/inde";
import { Outlet } from "react-router-dom";

export function Layout() {
    return (
        <>
            <Header />
            <Outlet />
        </>
    )
}