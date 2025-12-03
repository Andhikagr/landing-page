import React, { useState } from "react";
import logo1 from "../../assets/yamaha/logod.png";
import logo2 from "../../assets/sqew/sqewd.svg";
import { div } from "motion/react-client";
import { MdMenu, MdSearch } from "react-icons/md";
import Drawer from "../Drawer";
import DrawerOne from "../Drawer/DrawerYamaha";

import SearchOpen from "../Search/SearchOpen";

const NavYamaha = () => {
  const navMenu1 = ["Home", "About", "Product", "Coorporate", "Careers"];
  const TopMenu1 = ["My Yamaha", "Activity", "Help Center"];
  const [showDrawer, setShowDrawer] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);

  return (
    <div>
      {/* navbar version 1 */}
      <header>
        <nav className="fixed z-9999 w-full h-full">
          <div className="bg-slate-950 px-[5%] hidden lg:flex justify-end  py-2 text-neutral-100 w-full">
            <ul className="flex justify-end gap-5 items-center">
              {TopMenu1.map((top, i) => {
                return (
                  <li key={i} className="hidden lg:flex hover:text-red-600">
                    <a href="">{top}</a>
                  </li>
                );
              })}
              <SearchOpen
                openSearch={openSearch}
                setOpenSearch={setOpenSearch}
              />
            </ul>
          </div>
          <div className="w-full bg-neutral-100 flex px-[5%] justify-between text-blue-900 h-12 md:h-20 ">
            <div>
              <img src={logo1} alt="" className="w-18 md:w-32 mt-1" />
            </div>
            <ul className="flex  gap-2 lg:gap-10 items-center ">
              {navMenu1.map((nav, i) => {
                return (
                  <li
                    key={i}
                    className="hidden lg:flex justify-center group relative  h-full px-4 py-6 cursor-pointer"
                  >
                    <div className="absolute inset-0 group-hover:-skew-x-12 hover:bg-linear-to-r hover:from-blue-600 via-blue-500 hover:to-blue-400 h-full"></div>
                    <a
                      href=""
                      className=" cursor-pointer  z-10 pointer-events-none"
                    >
                      <h5 className="text-[1.3rem] font-semibold group-hover:text-neutral-100">
                        {nav}
                      </h5>
                    </a>
                  </li>
                );
              })}

              <button
                className="flex lg:hidden"
                onClick={() => setShowDrawer(true)}
              >
                <MdSearch className=" text-2xl text-blue-950 cursor-pointer " />
              </button>
              <button
                className="flex lg:hidden"
                onClick={() => setShowDrawer(true)}
              >
                <MdMenu className=" text-2xl text-blue-950 cursor-pointer " />
              </button>
            </ul>
          </div>
        </nav>
        <DrawerOne showDrawer={showDrawer} setShowDrawer={setShowDrawer} />
      </header>
    </div>
  );
};

export default NavYamaha;
