import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home"); // Track active menu item
  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <div className="flex items-center justify-between py-3 px-2 md:py-5 md:px-8">
      {/* Logo */}
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="w-[120px] md:w-[140px]" />
      </Link>

      {/* Desktop Menu (Hidden on small screens, shown on medium & large screens) */}
      <ul className="hidden md:flex list-none gap-5 text-lg text-[#49557e]">
        {["home", "menu", "mobile-app", "contact-us"].map((item) => (
          <li
            key={item}
            onClick={() => setMenu(item)}
            className={`cursor-pointer ${
              menu === item ? "border-b-2 border-[#ff6347]" : ""
            } transition-all duration-300`}
          >
            <Link to={`/${item === "home" ? "" : item}`}>
              {item.replace("-", " ").toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>

      {/* Right Section (Search, Basket, Sign-In) → Always visible */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Search Icon */}
        <img
          src={assets.search_icon}
          alt="Search"
          className="w-5 h-5 md:w-6 md:h-6"
        />

        {/* Basket Icon (with notification dot) */}
        <div className="relative">
          <Link to="/cart">
            <img
              src={assets.basket_icon}
              alt="Basket"
              className="w-5 h-5 md:w-6 md:h-6"
            />
          </Link>
          <div
            className={
              getTotalCartAmount() === 0
                ? ""
                : `absolute min-h-[8px] min-w-[8px] top-[-4px] right-[-4px] bg-[#ff6347] rounded-full`
            }
          ></div>
        </div>

        {/* Sign In Button */}
        <button
          className="bg-transparent text-[14px] md:text-[16px] text-[#49557e] py-1.5 px-3 md:py-2 md:px-4 border border-[#ff6347] rounded-3xl cursor-pointer hover:bg-[#fff4f2] transition duration-300"
          onClick={() => {
            setShowLogin(true);
          }}
        >
          Sign In
        </button>
      </div>
    </div>
  );
};

export default Navbar;
