import React from "react";
import { IoMdClose } from "react-icons/io";

const DrawerHonda = ({ showDrawer, setShowDrawer }) => {
  return (
    <div
      className={`fixed top-0 left-0 w-full h-full bg-white  
            transform transition-transform duration-500 ease-in-out 
            flex flex-col justify-between overflow-y-auto scrollbar-hide lg:hidden z-9999 text-theme
            ${showDrawer ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="py-10 px-[5%] justify-end flex">
        <IoMdClose
          className="text-2xl text-white bg-red-600 rounded-full p-1 cursor-pointer"
          onClick={() => setShowDrawer(false)}
        />
      </div>
    </div>
  );
};

export default DrawerHonda;
