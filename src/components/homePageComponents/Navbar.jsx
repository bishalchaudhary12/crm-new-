/** @format */

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md flex items-center justify-between py-3 px-10 z-50">
      <div className="flex items-center gap-4">
        <img src="\logo.jpeg" alt="Logo" className="h-10 w-10" />
        <h1 className="text-2xl font-bold">CRM</h1>
      </div>

      <div className="flex gap-8">
        <nav className="flex items-center gap-8 [&>a]:hover:underline font-medium text-gray-800">
          <a href="#home">Home</a>
          <a href="#customers">Customers</a>
          <a href="#reports">Reports</a>
          <a href="#settings">Settings</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="outline" className="border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white">Login</Button>
          </Link>
          {/* <Link to="/signup">
            <Button>Sign Up</Button>
          </Link> */}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
