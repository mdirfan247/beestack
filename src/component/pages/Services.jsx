import { Link, NavLink, Outlet, useParams } from "react-router";

export default function ServicesPage() {
     const {id}=useParams()
    return (
        <>
      
            <Outlet/>
      

        
          

        </>
    )
}