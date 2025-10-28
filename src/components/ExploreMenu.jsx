import React from "react";
import { menu_list } from "../assets/assets";

function ExploreMenu({ category, setCategory }) {
  return (
    <div className="flex flex-col gap-2 p-4 md:p-8 md:gap-5">
      {/* Title */}
      <h1 className="text-[#262626] font-medium text-2xl md:text-3xl">
        Explore Our Menu
      </h1>

      {/* Description */}
      <p className="max-w-xl text-[#808089] text-xs sm:text-sm md:text-base">
        Enjoy a variety of delicious dishes made with fresh ingredients. Whether
        you want something savory, sweet, or spicy, we have the perfect meal for
        you. Take a look at our menu and find your new favorite! 🍽️✨
      </p>

      {/* Scrollable Menu */}
      <div className="relative">
        <div className="flex gap-4 md:gap-8 px-5 py-3 overflow-x-auto scrollbar-hide whitespace-nowrap">
          {menu_list.map((item, index) => (
            <div
              key={index}
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name
                )
              }
              className="flex flex-col items-center cursor-pointer space-x-2"
            >
              {/* Category Image */}
              <img
                src={item.menu_image}
                alt={item.menu_name}
                className={`w-16 sm:w-20 md:w-[7.5vw] min-w-[60px] sm:min-w-[80px] rounded-full transition-all duration-300 ${
                  category === item.menu_name
                    ? "border-2 border-solid border-[#ff6347] scale-105"
                    : "hover:scale-105"
                }`}
              />
              {/* Category Name */}
              <p className="mt-3 text-[#747474] text-xs sm:text-sm md:text-lg">
                {item.menu_name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <hr className="mx-2.5 my-0 h-[2px] bg-gray-300 border-0" />
    </div>
  );
}

export default ExploreMenu;
