import { Outlet } from 'react-router-dom'
import AuthFooter from '../components/common/AuthFooter'
import Logo from '../components/common/Logo'

const AuthLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <header className="py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto flex items-center">
                    <Logo />
                </div>
            </header>
            <main className='flex-grow flex justify-center items-center px-4'>
                <div className="w-full">
                    <Outlet />
                </div>
            </main>
            <AuthFooter />
        </div>
    )
}

export default AuthLayout