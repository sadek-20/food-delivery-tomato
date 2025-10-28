import React, { useState } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const LoginPopup = ({ setShowLogin }) => {
  const [currentState, setCurrentState] = useState("Sign Up");

  return (
    <div className="fixed inset-0 z-50 bg-[#00000090] bg-opacity-50 flex items-center justify-center">
      <motion.form
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-[max(23vw,330px)] text-[#808080] bg-white flex flex-col gap-7 py-6 px-7.5 rounded-xl"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">{currentState}</h2>
          <img
            src={assets.cross_icon}
            alt="Close"
            className="cursor-pointer w-4"
            onClick={() => setShowLogin(false)}
          />
        </div>
        <div className="flex flex-col gap-4">
          {currentState === "Sign Up" && (
            <input
              type="text"
              placeholder="Your name"
              required
              className="p-2 border border-[#ff6347] rounded outline-none"
            />
          )}
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="p-2 border border-[#ff6347] rounded outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            required
            className="p-2 border border-[#ff6347] rounded outline-none"
          />
        </div>
        <button className="bg-[#ff6347] text-white py-2 rounded transition duration-300 hover:bg-[#e5533d] border-none cursor-pointer">
          {currentState === "Sign Up" ? "Create account" : "Login"}
        </button>
        <div className="flex items-start gap-2 mt-[-15px]">
          <input type="checkbox" required className="cursor-pointer mt-1.25" />
          <p className="text-xs">
            By continuing, I agree to the terms of use & Privacy Policy
          </p>
        </div>
        {currentState === "Login" ? (
          <div className="text-sm">
            <p>
              Forgot password?{" "}
              <span className="text-[#ff6347] cursor-pointer">Click here</span>
            </p>
            <p>
              Create a new account?{" "}
              <span
                className="text-[#ff6347] cursor-pointer"
                onClick={() => setCurrentState("Sign Up")}
              >
                Click here
              </span>
            </p>
          </div>
        ) : (
          <div className="text-sm">
            <p>
              Already have an account?
              <span
                className="text-[#ff6347] cursor-pointer"
                onClick={() => setCurrentState("Login")}
              >
                Login here
              </span>
            </p>
          </div>
        )}
      </motion.form>
    </div>
  );
};

export default LoginPopup;
