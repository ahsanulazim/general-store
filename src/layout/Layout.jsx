import { Outlet } from "react-router"
import Drawer from "../ui/Drawer"

const Layout = () => {
    return (
        <>
            <Drawer>
                <Outlet />
            </Drawer>
        </>
    )
}

export default Layout