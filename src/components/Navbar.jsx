import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-2xl font-bold">
          React Router App
        </h1>

        <div className="flex gap-6">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-300 font-bold"
                : "hover:text-gray-300"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-300 font-bold"
                : "hover:text-gray-300"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-300 font-bold"
                : "hover:text-gray-300"
            }
          >
            Users
          </NavLink>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;