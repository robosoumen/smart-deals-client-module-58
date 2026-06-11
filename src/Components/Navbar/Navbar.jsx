import React, { use } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { Link } from "react-router";

const Navbar = () => {
    const {user, logOut} = use(AuthContext);
    console.log('user is', user)

    const handleLogOut = () => {
        logOut().then(() => {
            console.log('log out successful');
            alert('log out success')
        })
        .catch(error => {
            console.log('error is',error);l
            alert('error happened')
        })
    }
  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/">All Products</NavLink>
      </li>
      <li>
        <NavLink to="/register">Register</NavLink>
      </li>
      <li>
        <NavLink to='/createProduct'>Create Product</NavLink>
      </li>
     {
        user &&  <><li>
        <NavLink to="/myProducts">My Products</NavLink>
      </li>
      <li>
        <NavLink to="/myBids">My Bids</NavLink>
      </li></>
     }
    
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
           {
            links
           }
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
         {
            links
         }
        </ul>
      </div>
      <div className="navbar-end">
        {
            user ? <a onClick={handleLogOut} className="btn">Sign Out</a> : <Link to='/register' className="btn">Register</Link>
        }
        
      </div>
    </div>
  );
};

export default Navbar;
