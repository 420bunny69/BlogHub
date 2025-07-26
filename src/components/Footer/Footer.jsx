import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo' // Ensure this path is correct

function Footer() {
    return (
        // Changed section background and border for minimalist look
        <section className="relative overflow-hidden py-10 md:py-12 lg:py-16 bg-gray-900 text-gray-300"> {/* Darker background, generous padding */}
            {/* Optional subtle border top: border-t border-gray-700 */}
            
            <div className="relative z-10 mx-auto max-w-7xl px-4">
                <div className="-m-6 flex flex-wrap">
                    {/* Left Column: Logo and Copyright */}
                    <div className="w-full p-6 md:w-1/2 lg:w-4/12"> {/* Adjusted width for logo column */}
                        <div className="flex h-full flex-col justify-between">
                            <div className="mb-6 inline-flex items-center"> {/* More mb for logo */}
                                <Logo width="80px" /> {/* Adjust logo size for footer if needed */}
                            </div>
                            <div>
                                <p className="text-sm text-gray-500"> {/* Subtler copyright text */}
                                    &copy; Copyright {new Date().getFullYear()}. All Rights Reserved by MyBlog.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Company Column */}
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <div className="h-full">
                            <h3 className="tracking-px mb-6 text-sm font-semibold uppercase text-gray-100"> {/* Stronger heading, lighter color */}
                                Company
                            </h3>
                            <ul>
                                <li className="mb-3"> {/* Slightly less mb for list items */}
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200" // Muted text, subtle hover
                                        to="/"
                                    >
                                        Features
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Pricing
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Affiliate Program
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Press Kit
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Support Column */}
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <div className="h-full">
                            <h3 className="tracking-px mb-6 text-sm font-semibold uppercase text-gray-100">
                                Support
                            </h3>
                            <ul>
                                <li className="mb-3">
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Account
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Help
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Contact Us
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Customer Support
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Legals Column */}
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12"> {/* Adjusted width to balance columns */}
                        <div className="h-full">
                            <h3 className="tracking-px mb-6 text-sm font-semibold uppercase text-gray-100">
                                Legals
                            </h3>
                            <ul>
                                <li className="mb-3">
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Terms &amp; Conditions
                                    </Link>
                                </li>
                                <li className="mb-3">
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className="text-base font-normal text-gray-400 hover:text-white transition-colors duration-200"
                                        to="/"
                                    >
                                        Licensing
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer
