import { Link } from "react-router"
import ThemeToggle from "./ThemeToggle"
import { Activity, useContext, useState } from "react"
import { ThemeProvider } from "../context/ThemeContext"
import Search from "./Search"
import { LuSearch, LuShoppingBasket } from "react-icons/lu"

const Navbar = () => {

    const { isDark } = useContext(ThemeProvider)
    const [showSearch, setShowSearch] = useState(false);

    return (
        <>
            <div className="navbar bg-base-100 shadow-sm sticky top-0 z-10 gap-5">
                <div className="navbar-start md:w-auto">
                    <div className="flex-none">
                        <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="inline-block h-6 w-6 stroke-current"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                ></path>
                            </svg>
                        </label>
                    </div>
                    <Link to="/" className="text-xl">
                        <img src={isDark ? "/logoipsum.svg" : "/logoipsum-light.svg"} alt="logo" />
                    </Link>
                </div>
                <div className="navbar-center sm:grow">
                    <Search className="hidden md:block grow" />
                </div>
                <div className="navbar-end gap-5 md:w-auto">
                    <button onClick={() => setShowSearch(!showSearch)}><LuSearch className="size-5 md:hidden" /></button>
                    <ThemeToggle />
                    <div className="indicator">
                        <span className="indicator-item badge badge-xs badge-secondary">12</span>
                        <button className="cursor-pointer"><LuShoppingBasket className="size-5" /></button>
                    </div>
                    <Link to="/login" className="hidden md:block">
                        <button className="btn btn-success">Login</button>
                    </Link>
                </div>
            </div>
            <Activity mode={showSearch ? "visible" : "hidden"}>
                <Search />
            </Activity>
        </>
    )
}

export default Navbar