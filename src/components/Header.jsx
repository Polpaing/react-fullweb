import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <>
            <header className='bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'>
                <div className='container mx-auto px-4 py-6'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center space-x-2'>
                            {/* {icon} */}
                            <h1 className='text-2xl font-bold'>React Fullewebapp</h1>
                        </div>
                        <nav>
                            <ul className='flex space-x-6'>
                                <li>
                                    <Link to="/" className='hover:text-blue-200 translate-colors duration-200'>Home</Link>
                                </li>
                                <li>
                                    <Link to="/about" className='hover:text-blue-200 translate-colors duration-200'>About</Link>
                                </li>
                                <li>
                                    <Link to="/service" className='hover:text-blue-200 translate-colors duration-200'>Service</Link>
                                </li>
                                <li>
                                    <Link to="/contact" className='hover:text-blue-200 translate-colors duration-200'>Contact</Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </header>

        </>
    )
}

export default Header