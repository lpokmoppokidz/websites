import React from "react";
import { CiSearch } from "react-icons/ci";
import { MdOutlineShoppingCart } from "react-icons/md";

import { CiHeart } from "react-icons/ci";
const Navbar = () => {
  const dataList = ["Home", "About", "Services", "Contact"];
  return (
    <div className="navbar">
      <div className="navbar-left">
        <h1>Exclusive</h1>
      </div>
      <div className="navbar-center">
        <nav>
          {dataList.map((item) => (
            <a href="#" key={item}>
              {item}
            </a>
          ))}
        </nav>
      </div>
      <div className="navbar-right">
        <div className="search-bar">
          <input type="text" placeholder="Search..." className="input-search" />
          <CiSearch className="kinhLup" />
        </div>
        <CiHeart />
        <MdOutlineShoppingCart />
      </div>
    </div>
  );
};

export default Navbar;
