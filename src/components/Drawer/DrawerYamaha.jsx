import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MenuDown, MenuMobile } from "../../data/MenuDown";
import logo from "../../assets/yamaha/logod.png";
import { RiArrowDownSFill } from "react-icons/ri";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { IoIosArrowForward, IoMdClose } from "react-icons/io";
import SearchOpen from "../Search/SearchOpen";
import { IoArrowForward, IoPlayForward } from "react-icons/io5";

const DrawerYamaha = ({ showDrawer, setShowDrawer }) => {
  const [openSubMobile, setOpenSubMobile] = useState(false);
  const [isActive, setIsActive] = useState("");

  const handleOpen = (menuName) => {
    setOpenSubMobile(openSubMobile === menuName ? false : menuName);
  };

  const MenuDrawer = [
    {
      Menu: "Home",
    },
    {
      Menu: "Corporate",
      Submenu: [
        "ABOUT US",
        "TWO YAMAHAS ONE PASSION",
        "YAMAHA EV",
        "YAMAHA GLOBAL",
        "CAREER",
        "YAMAHA WATER PURIFIER",
      ],
    },
    {
      Menu: "Products",
      Submenu: [
        "MAXI",
        "CLASSY",
        "MATIC",
        "SPORT",
        "OFF-ROAD",
        "MOPED",
        "POWER PRODUCT",
      ],
    },
    {
      Menu: "Dealer",
      Submenu: ["FIND DEALER", "SERVICES", "YAMAHA APP"],
    },
    {
      Menu: "Parts",
      Submenu: [
        "YAMAHA GENUINE PARTS",
        "YAMALUBE",
        "HELMET",
        "APPAREL",
        "ACCESSORIES",
      ],
    },
    {
      Menu: "Films",
      Submenu: ["RACING", "MY YAMAHA MOTOR MEMBERS", "SAFETY RIDING CAMPAIGN"],
    },
    {
      Menu: "Activity",
      Submenu: ["NEWS & EVENT", "COMMUNITY", "JINGLE COMPETITION"],
    },
  ];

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
            flex flex-col justify-between overflow-y-auto scrollbar-hide lg:hidden z-9999 text-theme
            ${showDrawer ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* Logo */}
      <div className="flex flex-col gap-5">
        <div className="w-full pt-6 flex justify-between items-center  gap-5 px-[5%]">
          <div className="w-full">
            <SearchOpen className="rounded-2xl transition-all duration-500 ease-in-out bg-white border-2 border-slate-300 text-theme px-2 py-1 outline-none relative placeholder:text-sm w-full" />
          </div>
          <IoMdClose
            className="text-2xl text-white bg-blue-950 rounded-full p-1 cursor-pointer"
            onClick={() => setShowDrawer(false)}
          />
        </div>
        <ul className="flex flex-col  cursor-pointer text-theme">
          {MenuDrawer.map((item) => {
            const isActiveMenu = isActive === item.Menu;
            return (
              <li key={item.Menu}>
                {/* MENU TANPA SUBMENU */}
                {!item.Submenu ? (
                  <div
                    className="block w-full px-6 hover:bg-stone-100"
                    onClick={() => {
                      setShowDrawer(false);
                      setIsActive(item.Menu);
                    }}
                  >
                    <h4 className="font-bold">{item.Menu}</h4>
                  </div>
                ) : (
                  <>
                    {/* MENU DENGAN SUBMENU */}
                    <div
                      className={`w-full  flex items-center gap-1 px-6 py-1 relative ${
                        isActiveMenu
                          ? "bg-linear-to-r from-blue-600 via-blue-500 to-blue-400 text-neutral-100"
                          : ""
                      }`}
                      onClick={() => {
                        handleOpen(item.Menu);
                        setIsActive(item.Menu);
                      }}
                    >
                      <h4 className="font-bold  ">{item.Menu}</h4>

                      <span
                        className={`transition-transform duration-300 ${
                          openSubMobile === item.Menu ? "rotate-90" : "rotate-0"
                        }`}
                      >
                        <IoIosArrowForward size={16} />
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
                          className="overflow-hidden "
                        >
                          {item.Submenu.map((child) => (
                            <li key={child} className="relative">
                              <a
                                className="block py-1 pl-8  "
                                onClick={() => setShowDrawer(false)}
                              >
                                <h5 className="font-bold hover:text-red-700">
                                  {child}
                                </h5>
                              </a>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-2 px-[5%] mb-3">
        <div className="flex gap-2  ">
          {social.map((soc) => {
            return (
              <div
                key={soc}
                className=" p-2 text-3xl text-theme rounded-full cursor-pointer hover:bg-red-600 hover:text-neutral-100 transition-all duration-200 ease-in-out"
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

export default DrawerYamaha;
