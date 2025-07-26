

import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import authService from './appwrite/auth'; 

import { Header, Footer } from './components'; 
import { Outlet } from 'react-router-dom'; 
import { login, logout } from './store/authSlice';
function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

useEffect(() => {
    authService.getCurrentUser()
        .then((userData) => {
            if (userData) {
                dispatch(login({ userData })); 
            } else {
                dispatch(logout());
            }
        })
        .finally(() => setLoading(false));
}, [dispatch]);

  return !loading ? ( 
    <div className='min-h-screen flex flex-wrap content-between bg-gray-50'>
      <div className='w-full block'>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center min-h-screen">
      <h1>Loading authentication status...</h1> 
    </div>
  );
}

export default App;
