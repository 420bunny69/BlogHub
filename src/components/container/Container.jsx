import React from 'react';

function Container({ children, fluid = false, className = '' }) {
   
    const containerClasses = fluid
        ? `w-full px-4 ${className}` 
        : `w-full max-w-7xl mx-auto px-4 ${className}`;

    return <div className={containerClasses}>{children}</div>;
}

export default Container;
