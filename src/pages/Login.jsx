import UserForm from "../ui/UserForm"

const Login = () => {
    return (
        <main className="min-h-[calc(100dvh-65px)] flex items-center justify-center">
            <UserForm isLogin={true} />
        </main>
    )
}

export default Login