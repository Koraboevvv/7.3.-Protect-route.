import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const Settings = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Settings</h2>

      <div className="flex space-x-4 border-b mb-6">
        <NavLink end to="" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-teal-500 text-teal-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-teal-500 pb-2'
        }>
          Profile
        </NavLink>
        <NavLink to="account" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-teal-500 text-teal-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-teal-500 pb-2'
        }>
          Account
        </NavLink>
        <NavLink to="notifications" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-teal-500 text-teal-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-teal-500 pb-2'
        }>
          Notifications
        </NavLink>
      </div>

      <div className="bg-white shadow-md rounded-md p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Settings;
