import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MenuDown, MenuMobile } from "../data/MenuDown";
import logo from "../assets/yamaha/logod.png";
import { RiArrowDownSFill } from "react-icons/ri";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

const Drawer = ({ showDrawer, setShowDrawer }) => {
  const [openSubMobile, setOpenSubMobile] = useState(false);

  const handleOpen = (menuName) => {
    setOpenSubMobile(openSubMobile === menuName ? false : menuName);
  };

  const social = [
    <FaXTwitter />,
    <FaInstagram />,
    <FaFacebook />,
    <FaYoutube />,
  ];

  return (
    <div
      className={`fixed top-0 left-0 w-full h-full bg-white  
            transform transition-transform duration-500 ease-in-out 
            flex flex-col overflow-y-auto scrollbar-hide lg:hidden z-9999 text-theme
            ${showDrawer ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* Logo */}
      <div className="w-full pt-6 flex justify-between items-center  gap-5 px-[5%]">
        <img src={logo} className="w-20" alt="" />
        <IoMdClose
          className="text-2xl text-white bg-red-600 rounded-full p-1 cursor-pointer"
          onClick={() => setShowDrawer(false)}
        />
      </div>

      {/* Menu */}
      <ul className="flex flex-col mt-6 cursor-pointer text-theme">
        {MenuMobile.map((item) => (
          <li key={item.Menu}>
            {/* MENU TANPA SUBMENU */}
            {!item.Submenu ? (
              <div
                className="block w-full px-6 py-4 hover:bg-stone-100"
                onClick={() => setShowDrawer(false)}
              >
                <h6 className="font-bold text-[18px] ">{item.Menu}</h6>
              </div>
            ) : (
              <>
                {/* MENU DENGAN SUBMENU */}
                <div
                  className="w-full hover:bg-stone-100 flex items-center gap-4 px-6 py-1 relative"
                  onClick={() => handleOpen(item.Menu)}
                >
                  <h6 className="font-bold text-[18px] ">{item.Menu}</h6>

                  <span
                    className={`transition-transform duration-300 ${
                      openSubMobile === item.Menu ? "rotate-180" : "rotate-0"
                    }`}
                  >
                    <RiArrowDownSFill size={22} />
                  </span>

                  {/* Garis bawah */}
                </div>

                {/* SUBMENU ANIMATED */}
                <AnimatePresence>
                  {openSubMobile === item.Menu && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden bg-gray-50"
                    >
                      {item.Submenu.map((child) => (
                        <li key={child} className="relative">
                          <a
                            className="block py-3 pl-8 text-[13px] font-semibold hover:text-red-700"
                            onClick={() => setShowDrawer(false)}
                          >
                            {child}
                          </a>

                          {/* garis bawah */}
                          <span className="absolute bottom-0 left-6 right-6 border-b border-gray-200"></span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </>
            )}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2 px-[5%] my-auto">
        <h5 className="text-red-600">Follow us on</h5>
        <div className="flex gap-2  ">
          {social.map((soc) => {
            return (
              <div
                key={soc}
                className=" p-2 text-2xl text-theme rounded-full cursor-pointer hover:bg-red-600 hover:text-neutral-100 transition-all duration-200 ease-in-out"
              >
                {soc}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Drawer;
