import React from "react";
import { motion } from "framer-motion";
import "./Header.css";
const Header = () => {
  return (
    <div className="header-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, staggerChildren: 0.3 }}
        className="header-content"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="header-title"
        >
          Order Your Favorite Food
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="header-description"
        >
          Choose from a variety of delicious dishes made with fresh ingredients.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="header-button"
        >
          View Menu
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Header;
