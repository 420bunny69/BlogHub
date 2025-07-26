import React from 'react'
import {Container, Logo, LogoutBtn} from '../index' 
import { Link } from 'react-router-dom'
import {useSelector} from 'react-redux'
import { useNavigate } from 'react-router-dom' 

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
 
  const userData = useSelector((state) => state.auth.userData) 
 
  const navigate = useNavigate() 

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
    
    <header className='py-4 bg-white border-b border-gray-100 shadow-sm'> 
      <Container>
       
        <nav className='flex items-center justify-between'>
          <div className='flex items-center'> 
            <Link to='/'>
             
              <Logo width='40px' className="mr-2" /> 
              
              {authStatus && userData && userData.name ? ( 
                <span className="text-xl font-semibold text-gray-800">
                  Welcome, {userData.name.split(' ')[0]}!
                </span>
              ) : (
                <span className="text-xl font-semibold text-gray-800">
                  MyBlog
                </span>
              )}
             
            </Link>
          </div>
         
          <ul className='flex items-center space-x-4'>
            {navItems.map((item) =>
            item.active ? (
              <li key={item.name}>
               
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
