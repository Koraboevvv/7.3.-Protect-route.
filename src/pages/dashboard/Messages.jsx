import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const Messages = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Messages</h2>

      <div className="flex space-x-4 border-b mb-6">
        <NavLink end to="" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-purple-500 text-purple-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-purple-500 pb-2'
        }>
          Inbox
        </NavLink>
        <NavLink to="sent" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-purple-500 text-purple-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-purple-500 pb-2'
        }>
          Sent
        </NavLink>
        <NavLink to="archived" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-purple-500 text-purple-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-purple-500 pb-2'
        }>
          Archived
        </NavLink>
      </div>

      <div className="bg-white shadow-md rounded-md p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Messages;
