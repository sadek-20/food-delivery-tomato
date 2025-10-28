import React from "react";
import { assets } from "../assets/assets";

function AppDownload() {
  return (
    <div className="m-auto mt-10 text-center font-medium">
      <div>
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl">
          For Better Experience Download <br />
          Tomato App
        </p>
        <div className="flex justify-center mt-5 gap-4">
          <img
            src={assets.play_store}
            alt="Play Store"
            className="w-24 sm:w-32 md:w-40 lg:w-48 transform transition duration-300 ease-in-out hover:scale-105"
          />
          <img
            src={assets.app_store}
            alt="App Store"
            className="w-24 sm:w-32 md:w-40 lg:w-48 transform transition duration-300 ease-in-out hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
}

export default AppDownload;
