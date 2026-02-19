import { Link } from "react-router"

const UserForm = ({ isLogin }) => {
    return (
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
            <legend className="fieldset-legend">{isLogin ? "Login" : "Registration"}</legend>

            {isLogin ? <></> : <>
                <label htmlFor="full-name" className="label">Full Name</label>
                <input name="full-name" type="text" className="input" placeholder="Enter Your Full Name" />
            </>}

            <label className="label">Email</label>
            <input type="email" className="input" placeholder="Email" />

            <label className="label">Password</label>
            <input type="password" className="input" placeholder="Password" />
            {isLogin ? <Link to="#" className="link link-hover link-success">Forgot Password?</Link> : <></>}
            <button className="btn btn-success mt-4">{isLogin ? "Login" : "Registration"}</button>
            <p>{isLogin ? <>Don't have an account? <Link className="link link-success" to="/register">Register Here</Link></> : <>Already Have an Account? <Link className="link link-success" to="/login">Login Here</Link></>}</p>
        </fieldset>
    )
}

export default UserForm