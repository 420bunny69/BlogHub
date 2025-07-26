import React from 'react'
import {Container, Logo, LogoutBtn} from '../index' // Assuming Logo and LogoutBtn are correctly imported from index.js
import { Link } from 'react-router-dom'
import {useSelector} from 'react-redux'
import { useNavigate } from 'react-router-dom' // Still useful for LogoutBtn or specific scenarios

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate() // Keep navigate for programmatic navigation if needed elsewhere, like LogoutBtn

  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    },
  ]


  return (
    // Updated header classes for minimalist style
    <header className='py-4 bg-white border-b border-gray-100 shadow-sm'> {/* Lighter background, subtle border and shadow */}
      <Container>
        {/* Adjusted flex for better alignment */}
        <nav className='flex items-center justify-between'>
          <div className='flex items-center'> {/* Container for Logo and optional site title */}
            <Link to='/'>
              {/* Added className to Logo for more control over its size and spacing */}
              <Logo width='40px' className="mr-2" /> {/* Smaller logo for minimalist, added right margin */}
              {/* Optional: Add your site title text here */}
              <span className="text-xl font-semibold text-gray-800">MyBlog</span>
            </Link>
          </div>
          {/* Used space-x for consistent spacing between nav items */}
          <ul className='flex items-center space-x-4'>
            {navItems.map((item) =>
            item.active ? (
              <li key={item.name}>
                {/* Changed button to Link for proper navigation, updated styling for minimalist look */}
                <Link
                  to={item.slug}
                  className='text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200 px-3 py-2 rounded-md' // Adjusted padding and hover
                >
                  {item.name}
                </Link>
              </li>
            ) : null
            )}
            {authStatus && (
              <li>
                {/* Ensure LogoutBtn also has appropriate styling */}
                <LogoutBtn className="text-gray-600 hover:text-gray-900 font-medium transition-colors duration-200 px-3 py-2 rounded-md" />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header
