import React from 'react'
import { Outlet } from 'react-router-dom';

function AppLayout() {
  return (

    <div>
      <div className='grid-bacground '></div>
      <Outlet />
    </div>
  );
}

export default AppLayout;