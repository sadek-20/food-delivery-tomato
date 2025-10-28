import React from "react";
import { FaFacebook, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="flex flex-col items-center bg-[#272525] text-[#d9d9d9] gap-5 p-5 md:p-[20px_8vw] mt-20 rounded-t-2xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex flex-col items-start gap-5">
          <img src={assets.logo} alt="Tomato Logo" className="w-32 md:w-48" />
          <p className="font-medium text-sm md:text-base">
            <span className="font-bold text-lg">Tomato Food Delivery,</span>{" "}
            brings fresh, delicious meals straight to your door. Enjoy a variety
            of dishes with fast, hassle-free delivery. Great food is just a
            click away!
          </p>
          <div>
            <ul className="flex space-x-2 cursor-pointer text-xl">
              <Link to="#">
                <FaFacebook />
              </Link>
              <Link to="#">
                <FaWhatsapp />
              </Link>
              <Link to="#">
                <FaLinkedin />
              </Link>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-start gap-5">
          <h1 className="text-lg text-white">COMPANY</h1>
          <ul className="flex flex-col space-y-2 cursor-pointer">
            <Link to="#">Home</Link>
            <Link to="#">About Us</Link>
            <Link to="#">Delivery</Link>
            <Link to="#">Privacy Policy</Link>
          </ul>
        </div>
        <div className="flex flex-col items-start gap-5">
          <h1 className="text-lg text-white">GET IN TOUCH</h1>
          <ul className="space-y-3 flex flex-col">
            <Link to="#">+252663287</Link>
            <Link to="#">contact@Tomato.com</Link>
          </ul>
        </div>
      </div>
      <hr className="w-full h-[2px] mt-2 bg-gray-300 border-none" />
      <div>
        <p>2025 Tomato. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
