import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-800 text-white flex flex-col p-6 space-y-4">
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
        <nav className="flex flex-col space-y-2">
          <NavLink
            end
            to=""
            className={({ isActive }) =>
              isActive
                ? "bg-gray-700 px-4 py-2 rounded-md font-semibold"
                : "px-4 py-2 rounded-md hover:bg-gray-700 transition"
            }
          >
            Statistic
          </NavLink>
          <NavLink
            to="users"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-700 px-4 py-2 rounded-md font-semibold"
                : "px-4 py-2 rounded-md hover:bg-gray-700 transition"
            }
          >
            Users
          </NavLink>
          <NavLink
            to="products"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-700 px-4 py-2 rounded-md font-semibold"
                : "px-4 py-2 rounded-md hover:bg-gray-700 transition"
            }
          >
            Products
          </NavLink>
          <NavLink
            to="messages"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-700 px-4 py-2 rounded-md font-semibold"
                : "px-4 py-2 rounded-md hover:bg-gray-700 transition"
            }
          >
            Messages
          </NavLink>
          <NavLink
            to="settings"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-700 px-4 py-2 rounded-md font-semibold"
                : "px-4 py-2 rounded-md hover:bg-gray-700 transition"
            }
          >
            Settings
          </NavLink>
          <NavLink
            to="reports"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-700 px-4 py-2 rounded-md font-semibold"
                : "px-4 py-2 rounded-md hover:bg-gray-700 transition"
            }
          >
            Reports
          </NavLink>
          <NavLink
            to="support"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-700 px-4 py-2 rounded-md font-semibold"
                : "px-4 py-2 rounded-md hover:bg-gray-700 transition"
            }
          >
            Support
          </NavLink>

          <button className="text-left px-4 py-2 rounded-md hover:bg-gray-700 transition">
            Orders
          </button>
        </nav>
      </aside>

      <div className="flex-1 bg-gray-100">
        <header className="bg-white shadow-md p-4 ">
          <h1 className="text-xl font-bold">Welcome to Dashboard</h1>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
