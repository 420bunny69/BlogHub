import React from 'react'
import appLogo from '../assets/my-logo-removebg-preview.png';

// Add 'className' to the destructuring, and give it a default empty string
function Logo({ width = '100px', className = '' }) {
  return (
    // Now 'className' is defined and can be used
    <div className={`logo-container ${className}`}>
      <img src={appLogo} alt="Your App Logo" style={{ width: width }} className="h-full object-contain" />
      {/* The commented-out line below is also fine if you want to pass sizing classes from parent */}
      {/* <img src={appLogo} alt="Your App Logo" className={`h-full object-contain ${className}`} /> */}
    </div>
  )
}

export default Logo
