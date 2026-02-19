import UserForm from "../ui/UserForm"

const Registration = () => {
    return (
        <main className="min-h-[calc(100dvh-65px)] flex items-center justify-center">
            <UserForm isLogin={false} />
        </main>
    )
}

export default Registration