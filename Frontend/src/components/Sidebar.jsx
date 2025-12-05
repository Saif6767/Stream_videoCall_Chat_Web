import React from 'react'
import useAuthUser from '../hooks/useAuthUser';
import { Link, useLocation } from 'react-router-dom';
import { BellIcon, HomeIcon, ShipWheelIcon, UserIcon } from 'lucide-react';

const Sidebar = () => {
    const { authUser } = useAuthUser();
    const location = useLocation();
    const currentPath = location.pathname;

    return (
        <aside className='w-64 bg-gradient-to-b from-base-200 to-base-300 border-r border-base-300/50 hidden lg:flex flex-col h-screen sticky top-0 shadow-xl'>
            {/* Logo Section */}
            <div className='p-6 border-b border-base-300/50 bg-base-100/30 backdrop-blur-sm'>
                <Link to='/' className='flex items-center gap-3 group' >
                    <div className='p-2 rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110'>
                        <ShipWheelIcon className='size-6 text-white' />
                    </div>
                    <span className='text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent tracking-tight'>
                        Streamify
                    </span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className='flex-1 p-4 space-y-2'>
                <Link
                    to='/'
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        currentPath === '/' 
                            ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30' 
                            : 'hover:bg-base-100/50 text-base-content/70 hover:text-base-content'
                    }`}>
                    <HomeIcon className={`size-5 transition-transform duration-300 ${
                        currentPath === '/' ? 'scale-110' : 'group-hover:scale-110'
                    }`} />
                    <span className='font-medium'>Home</span>
                    {currentPath === '/' && (
                        <div className='ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse'></div>
                    )}
                </Link>
        
                <Link
                    to='/friends'
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        currentPath === '/friends' 
                            ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30' 
                            : 'hover:bg-base-100/50 text-base-content/70 hover:text-base-content'
                    }`}>
                    <UserIcon className={`size-5 transition-transform duration-300 ${
                        currentPath === '/friends' ? 'scale-110' : 'group-hover:scale-110'
                    }`} />
                    <span className='font-medium'>Friends</span>
                    {currentPath === '/friends' && (
                        <div className='ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse'></div>
                    )}
                </Link>

                <Link
                    to='/notifications'
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                        currentPath === '/notifications' 
                            ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30' 
                            : 'hover:bg-base-100/50 text-base-content/70 hover:text-base-content'
                    }`}>
                    <BellIcon className={`size-5 transition-transform duration-300 ${
                        currentPath === '/notifications' ? 'scale-110' : 'group-hover:scale-110'
                    }`} />
                    <span className='font-medium'>Notifications</span>
                    {currentPath === '/notifications' && (
                        <div className='ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse'></div>
                    )}
                </Link>
            </nav>

            {/* User profile section */}
            <div className='p-4 border-t border-base-300/50 bg-base-100/20 backdrop-blur-sm mt-auto'>
                <div className='flex items-center gap-3 p-3 rounded-xl bg-base-100/40 hover:bg-base-100/60 transition-all duration-300 cursor-pointer group'>
                    <div className='avatar online'>
                        <div className='w-11 rounded-full ring-2 ring-success ring-offset-2 ring-offset-base-200 group-hover:ring-primary transition-all duration-300'>
                            <img src={authUser?.profilePic} alt="User Avatar" />
                        </div>
                    </div>
                    <div className='flex-1 min-w-0'>
                        <p className='font-semibold text-sm truncate'>{authUser?.fullName}</p>
                        <p className='text-xs text-success flex items-center gap-1.5'>
                            <span className='size-2 rounded-full bg-success inline-block animate-pulse'></span>
                            Online
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar