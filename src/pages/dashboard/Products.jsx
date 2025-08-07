import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const Products = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Products</h2>

      <div className="flex space-x-4 border-b mb-6">
        <NavLink
          end
          to=""
          className={({ isActive }) =>
            isActive
              ? 'border-b-2 border-gray-700 text-gray-800 pb-2 font-semibold'
              : 'text-gray-600 hover:text-gray-800 pb-2'
          }
        >
          All
        </NavLink>

        <NavLink
          to="in-stock"
          className={({ isActive }) =>
            isActive
              ? 'border-b-2 border-gray-700 text-gray-800 pb-2 font-semibold'
              : 'text-gray-600 hover:text-gray-800 pb-2'
          }
        >
          In Stock
        </NavLink>

        <NavLink
          to="out-of-stock"
          className={({ isActive }) =>
            isActive
              ? 'border-b-2 border-gray-700 text-gray-800 pb-2 font-semibold'
              : 'text-gray-600 hover:text-gray-800 pb-2'
          }
        >
          Out of Stock
        </NavLink>
      </div>

      <div className="bg-white shadow-md rounded-md p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Products;
