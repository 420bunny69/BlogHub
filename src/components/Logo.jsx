import React from 'react'
import appLogo from '../assets/my-logo.jpeg';
function Logo({width = '100px'}) {
  return (
    <div className={`logo-container ${className}`}> {/* Add a container div for potential styling */}
      <img src={appLogo} alt="Your App Logo" style={{ width: width }} className="h-full object-contain" />
      {/* Or if you want to use className for sizing: */}
      {/* <img src={appLogo} alt="Your App Logo" className={`h-full object-contain ${className}`} /> */}
    </div>
  )
}

export default Logo
