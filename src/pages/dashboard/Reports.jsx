import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const Reports = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Reports</h2>

      <div className="flex space-x-4 border-b mb-6">
        <NavLink end to="" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-red-500 text-red-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-red-500 pb-2'
        }>
          Daily
        </NavLink>
        <NavLink to="monthly" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-red-500 text-red-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-red-500 pb-2'
        }>
          Monthly
        </NavLink>
        <NavLink to="yearly" className={({ isActive }) =>
          isActive
            ? 'border-b-2 border-red-500 text-red-600 pb-2 font-semibold'
            : 'text-gray-600 hover:text-red-500 pb-2'
        }>
          Yearly
        </NavLink>
      </div>

      <div className="bg-white shadow-md rounded-md p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Reports;
