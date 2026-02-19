import { LuHouse, LuShoppingBasket, LuUser } from "react-icons/lu"
import { NavLink } from "react-router"

const Dock = () => {
    return (
        <div className="dock md:hidden">
            <NavLink to="/" className={({ isActive }) => isActive ? "dock-active" : ""}>
                <LuHouse className="size-[1.2em]" />
                <span className="dock-label">Home</span>
            </NavLink>

            <NavLink to="/cart" className={({ isActive }) => isActive ? "dock-active" : ""}>
                <LuShoppingBasket className="size-[1.2em]" />
                <span className="dock-label">Cart</span>
            </NavLink>

            <NavLink to="/login" className={({ isActive }) => isActive ? "dock-active" : ""}>
                <LuUser className="size-[1.2em]" />
                <span className="dock-label">Account</span>
            </NavLink>
        </div>
    )
}

export default Dock