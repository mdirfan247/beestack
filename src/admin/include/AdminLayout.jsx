import { Outlet } from "react-router";
 
import AdminFooter from "./AdminFooter";
import AdminLinks from "./AdminLink";

export default function AdminLayout() {
    return(
        <>
        <AdminLinks/>
            <div className="vh-100">
            <Outlet/>
            </div>
        <AdminFooter/>
        </>
    )
}