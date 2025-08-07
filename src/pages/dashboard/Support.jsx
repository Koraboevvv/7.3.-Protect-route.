import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const Support = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Support</h2>

      <div className="flex space-x-4 border-b mb-6">
        <NavLink end to="" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-yellow-500 text-yellow-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-yellow-500 pb-2'
        }>
          Tickets
        </NavLink>
        <NavLink to="faq" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-yellow-500 text-yellow-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-yellow-500 pb-2'
        }>
          FAQ
        </NavLink>
        <NavLink to="chat" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-yellow-500 text-yellow-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-yellow-500 pb-2'
        }>
          Live Chat
        </NavLink>
      </div>

      <div className="bg-white shadow-md rounded-md p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Support;
