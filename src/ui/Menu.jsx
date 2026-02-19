import { NavLink } from "react-router"

const Menu = () => {
    return (
        <>
            <li><NavLink to="/" className={({ isActive }) => isActive ? "menu-active" : ""}>Home</NavLink></li>
            <li><NavLink to="/products" className={({ isActive }) => isActive ? "menu-active" : ""}>Products</NavLink></li>
        </>
    )
}

export default Menu