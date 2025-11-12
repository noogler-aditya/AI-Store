import { Socials } from "../../constants/index";
import Image from "next/image";
import React from "react";
import SearchBar from "../SearchBar"

const Navbar = () => {
  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-50 px-10">
      <div className="w-full h-full flex flex-row items-center justify-between m-auto px-[10px] relative">
        
        {/* Logo/Title Section (Left Aligned) */}
        <span className="text-xl font-bold ml-[10px] hidden md:block text-gray-300">
          AI Store
        </span>

        {/* Search Bar Container (Centered Absolutely) */}
        <div className="
            absolute 
            left-1/2 
            top-1/2 
            -translate-x-1/2 
            -translate-y-1/2 
            w-full 
            max-w-[500px] 
            h-full 
            flex 
            items-center 
            justify-center
        ">
          <SearchBar/>
        </div>

        {/* This is an empty placeholder to keep 'justify-between' structure, 
            which is useful if you later add icons or profile links to the right. 
            If you don't need the structure, you can remove this. */}
        <div className="hidden md:block w-[100px] h-full">
            {/* Future right-side elements go here (e.g., login, icons) */}
        </div>

      </div>
    </div>
  );
};

export default Navbar;
