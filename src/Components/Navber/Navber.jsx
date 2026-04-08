import React from "react";
import { NavLink } from "react-router-dom";

const Navber = () => {
  return (
    <div className="sticky top-0 z-50 bg-base-100/90 backdrop-blur-md border-b border-base-200 w-[100%]">
      <div className="navbar   px-4 md:px-6 shadow-sm">
        
        {/* Left */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden px-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] w-56 rounded-2xl bg-base-100 p-3 shadow-xl border border-base-200 gap-2"
            >
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    isActive
                      ? "btn btn-success btn-sm text-white"
                      : "btn btn-ghost btn-sm"
                  }
                >
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink
                  to={"/listed-books"}
                  className={({ isActive }) =>
                    isActive
                      ? "btn btn-success btn-sm text-white"
                      : "btn btn-ghost btn-sm"
                  }
                >
                  Listed Books
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/pages-to-read"
                  className={({ isActive }) =>
                    isActive
                      ? "btn btn-success btn-sm text-white"
                      : "btn btn-ghost btn-sm"
                  }
                >
                  Pages to Read
                </NavLink>
              </li>
            </ul>
          </div>

          <NavLink to="/" className="text-xl md:text-2xl font-extrabold text-gray-800">
            Book Vibe
          </NavLink>
        </div>

        {/* Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-4">
            <li>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive
                    ? "btn btn-success btn-sm text-white"
                    : "btn btn-outline btn-success btn-sm"
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/books"
                className={({ isActive }) =>
                  isActive
                    ? "btn btn-success btn-sm text-white"
                    : "btn btn-outline btn-success btn-sm"
                }
              >
                Listed Books
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/pages-to-read"
                className={({ isActive }) =>
                  isActive
                    ? "btn btn-success btn-sm text-white"
                    : "btn btn-outline btn-success btn-sm"
                }
              >
                Pages to Read
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right */}
        <div className="navbar-end gap-2">
          <button className="btn btn-success btn-sm md:btn-md text-white">
            Sign In
          </button>
          <button className="btn btn-info btn-sm md:btn-md text-white">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navber;