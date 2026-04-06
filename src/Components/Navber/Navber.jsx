import React from "react";
import { Link, NavLink } from "react-router";

const Navber = () => {
  return (
    <div className="sticky z-10 ">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <button className="h-5 w-5">Book Vibe</button>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>Listed Books</a>
              </li>
              <li>
                <a>Pages to Read</a>
              </li>
            </ul>
          </div>
          <a className="btn btn-ghost text-xl font-bold">Book Vibe</a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-6">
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
                to="/page-not-found"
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

        <div className="navbar-end gap-2">
          <a className="btn btn-success text-white">Sign In</a>
          <a className="btn btn-info text-white">Sign Up</a>
        </div>
      </div>
    </div>
  );
};

export default Navber;
