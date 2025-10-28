import React, { useContext } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";
import { StoreContext } from "../context/StoreContext";

const FoodItem = ({ id, price, name, description, image }) => {
  const { addToCart, cartItems, removeFromCart } = useContext(StoreContext);

  return (
    <motion.div
      className="w-full rounded-md shadow-lg bg-white"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Food Image */}
      <div className="relative">
        <img src={image} alt={name} className="w-full rounded-t-2xl" />

        {/* Add/Remove from Cart */}
        {!cartItems[id] ? (
          <img
            className="absolute w-8 bottom-4 right-4 cursor-pointer rounded-full transition-transform duration-200 hover:scale-110"
            src={assets.add_icon_white}
            alt="Add to cart"
            onClick={() => addToCart(id)}
          />
        ) : (
          <div className="absolute bottom-5 right-5 flex items-center gap-2 p-1 rounded-full bg-white shadow-md">
            <img
              className="w-7 cursor-pointer transition-transform duration-200 hover:scale-110"
              src={assets.remove_icon_red}
              alt="Remove item"
              onClick={() => removeFromCart(id)}
            />
            <p className="text-[#676767] text-sm font-medium">
              {cartItems[id]}
            </p>
            <img
              className="w-7 cursor-pointer transition-transform duration-200 hover:scale-110"
              src={assets.add_icon_green}
              alt="Add item"
              onClick={() => addToCart(id)}
            />
          </div>
        )}
      </div>

      {/* Food Details */}
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <p className="font-medium text-lg sm:text-xl truncate">{name}</p>
          <img src={assets.rating_starts} alt="Rating" className="w-[70px]" />
        </div>
        <p className="text-[#676767] text-sm sm:text-base truncate">
          {description}
        </p>
        <p className="text-[#ff6347] text-xl font-medium mt-2">${price}</p>
      </div>
    </motion.div>
  );
};

export default FoodItem;
