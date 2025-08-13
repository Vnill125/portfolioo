import React from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-40"
    >
      <div className="container flex items-center justify-between py-4">
        <div className="text-xl font-bold">Krystian Muszyński</div>
        <nav className="hidden md:flex gap-6 text-sm">
          <Link to="work" smooth={true} className="cursor-pointer">Projects</Link>
          <Link to="about" smooth={true} className="cursor-pointer">About</Link>
          <Link to="contact" smooth={true} className="cursor-pointer">Contact</Link>
        </nav>
      </div>
    </motion.header>
  );
}
