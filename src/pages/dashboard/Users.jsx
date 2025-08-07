import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const Users = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Users</h2>

      <div className="flex space-x-4 border-b mb-6">
        <NavLink
          end
          to=""
          className={({ isActive }) =>
            isActive
              ? 'border-b-2 border-blue-500 text-blue-600 pb-2 font-semibold'
              : 'text-gray-600 hover:text-blue-500 pb-2'
          }
        >
          Active
        </NavLink>

        <NavLink
          to="archive"
          className={({ isActive }) =>
            isActive
              ? 'border-b-2 border-blue-500 text-blue-600 pb-2 font-semibold'
              : 'text-gray-600 hover:text-blue-500 pb-2'
          }
        >
          Archive
        </NavLink>

        <NavLink
          to="deleted"
          className={({ isActive }) =>
            isActive
              ? 'border-b-2 border-blue-500 text-blue-600 pb-2 font-semibold'
              : 'text-gray-600 hover:text-blue-500 pb-2'
          }
        >
          Deleted
        </NavLink>
      </div>

      <div className="bg-white shadow-md rounded-md p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Users;
