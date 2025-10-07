import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const Navbar = () => {
    const isAuthenticated = useAuthStore(state => state.isAuthenticated);
    const user = useAuthStore(state => state.user);
    const logout = useAuthStore(state => state.logout);

    const baseClasses = "text-white px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out";
    const activeClasses = "bg-blue-800";
    const inactiveClasses = "hover:bg-blue-700";

    return (
        <nav className="bg-blue-900 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    
                    <div className="flex items-center">
                        <NavLink to="/" className="text-xl font-bold text-white hover:text-blue-200">
                            Product Manager
                        </NavLink>
                    </div>

                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                <NavLink 
                                    to="/" 
                                    className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
                                >
                                    Products
                                </NavLink>
                                <NavLink 
                                    to="/profile" 
                                    className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
                                >
                                    {user?.fullName ? `Hello, ${user.fullName.split(' ')[0]}` : 'Profile'}
                                </NavLink>
                                <button
                                    onClick={logout}
                                    className={`${baseClasses} bg-red-600 hover:bg-red-700`}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login" className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
                                    Login
                                </NavLink>
                                <NavLink to="/register" className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
                                    Register
                                </NavLink>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;