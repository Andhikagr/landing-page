import React, { useEffect, useState } from "react";
import logo from "../assets/yamaha/logo.png";
import logo1 from "../assets/logo.svg";
import { BiMenu, BiSearchAlt } from "react-icons/bi";
import { CiSearch } from "react-icons/ci";
import { li } from "motion/react-client";
import SearchInput from "./SearchInput";
import { IoMenu } from "react-icons/io5";
import { MenuDown } from "../data/MenuDown";
import Drawer from "./Drawer";

const NavbarOne = () => {
  const MenuUp = ["My Yamaha Motor Members", "Activity", "Help Center"];
  const [scrolled, setScrolled] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.1;
      const isSmall = window.innerWidth <= 1024;

      if (isSmall) {
        setScrolled(true);
      } else {
        setScrolled(window.scrollY > threshold);
      }
    };

    handleScroll(); // cek awal saat page load
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll); // cek juga saat resize
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <>
      <header className="fixed z-9999">
        <nav className="min-w-screen">
          <div className="flex w-full h-12 bg-[#060B18]  justify-end px-[5%] py-3 gap-5 items-center text-neutral-200">
            {MenuUp.map((mu, i) => {
              return (
                <li
                  key={i}
                  className={`flex list-none hover:text-red-600 transition-all duration-200 ease-in-out ${
                    openSearch
                      ? "-translate-y-100 md:translate-y-0"
                      : "translate-y-0"
                  }`}
                >
                  <a href="">{mu}</a>
                </li>
              );
            })}
            <SearchInput
              openSearch={openSearch}
              setOpenSearch={setOpenSearch}
            />
          </div>
          <div
            className={` flex justify-between px-[5%] gap-5 h-16  transition-all duration-300 ease-in-out ${
              scrolled ? "bg-white  shadow-theme" : ""
            }`}
          >
            <div>
              <img
                src={` ${scrolled ? logo : logo1}`}
                alt=""
                className={`w-full h-12 transition-all duration-300 ease-in-out mt-2 ${
                  scrolled ? "scale-100" : "scale-150"
                }`}
              />
            </div>
            <div className={`hidden lg:flex gap-5 items-center `}>
              {MenuDown.map((md, i) => {
                return (
                  <li
                    key={i}
                    className={`  list-none transition-all duration-100 ease-in-out -skew-x-8  h-full px-2   ${
                      scrolled
                        ? "text-blue-900 items-center hover:bg-linear-to-r hover:from-blue-800 hover:to-blue-950 hover:text-neutral-100"
                        : "text-neutral-200 hover:text-red-600"
                    }`}
                  >
                    <a href="">
                      <h5 className="py-4">{md}</h5>
                    </a>
                  </li>
                );
              })}
            </div>
            <button
              className="flex mt-4 text-theme lg:hidden cursor-pointer"
              onClick={() => setShowDrawer(!showDrawer)}
            >
              <IoMenu className="text-3xl " />
            </button>
          </div>
        </nav>
        <Drawer showDrawer={showDrawer} setShowDrawer={setShowDrawer} />
      </header>
    </>
  );
};

export default NavbarOne;
