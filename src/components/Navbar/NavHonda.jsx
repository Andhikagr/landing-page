import React, { useEffect, useRef, useState } from "react";
import logo from "../../assets/honda/HPM.svg";
import { AiOutlineProduct } from "react-icons/ai";
import { IoIosArrowDown } from "react-icons/io";
import { div, section, ul } from "motion/react-client";
import { HondaCars, HondaTek } from "../../data/Honda";
import { AnimatePresence, motion } from "motion/react";
import { RiMenu2Fill } from "react-icons/ri";
import DrawerHonda from "../Drawer/DrawerHonda";

const NavHonda = () => {
  const [openCars, setOpenCars] = useState(false);
  const [openTech, setOpenTech] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest("[data-dropdown='true']")) {
        setOpen(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const carsButton = document.getElementById("cars-container");
      const carsButtonMob = document.getElementById("cars-mob");
      const carsShow = document.getElementById("cars-show");
      if (
        carsButton &&
        !carsButton.contains(e.target) &&
        carsShow &&
        !carsShow.contains(e.target) &&
        carsButtonMob.contains(e.target) &&
        !carsButtonMob.contains(e.target)
      ) {
        setOpenCars(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const techButton = document.getElementById("tech-but");
      const techShow = document.getElementById("tech-show");
      if (
        techButton &&
        !techButton.contains(e.target) &&
        techShow &&
        !techShow.contains(e.target)
      ) {
        setOpenTech(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const HondaMenu = [
    {
      label: "PROMOTIONS",
    },
    {
      label: "AFTER SALES",
      subLabel: [
        {
          textLabel: "Layanan Service",
          subText: [
            "Biaya Perawatan Berkala",
            "Pilih Paket Perawatan",
            "Quick Maintance",
            "Body & Paint",
            "Extended Warranty",
          ],
        },
        {
          textLabel: "Customer Care",
          subText: [
            "Hubungi Customer Care",
            "Honda Experience (Bantuan Darurat)",
            "Download Honda e-Care",
          ],
        },
        {
          textLabel: "Honda Genuine Parts",
          subText: [
            "Garansi Parts Honda",
            "Info & Harga Parts",
            "Harga Aksesori",
          ],
        },
      ],
    },
    {
      label: "NEWS & EVENTS",
      subLabel: {
        textLabel: ["News", "Events", "Honda Racing Indonesia"],
      },
    },
  ];

  return (
    <header>
      <nav className="w-full text-neutral-600 shadow-theme fixed z-9999">
        <div
          className={`hidden lg:flex items-center justify-between px-[5%] py-8 bg-white ${
            openCars ? "border-b-2 border-red-600" : ""
          }`}
        >
          <img src={logo} alt="" className="w-96" />
          <ul className="flex gap-2">
            <div id="cars-container">
              <button
                className="flex gap-2 items-center justify-center px-4 py-1 group cursor-pointer"
                onClick={() => setOpenCars((prev) => !prev)}
              >
                <AiOutlineProduct className="text-lg  group-hover:text-red-600" />
                <p className="font-semibold text-sm group-hover:text-red-600">
                  CARS
                </p>
              </button>
            </div>
            {HondaMenu.map((hon, i) => {
              const isOpen = open === hon.label;
              return (
                <li data-dropdown="true" key={i} className="px-4 py-1 relative">
                  <button
                    className="group font-semibold cursor-pointer flex gap-1 items-center"
                    onClick={() => setOpen(isOpen ? null : hon.label)}
                  >
                    <p className="text-sm group-hover:text-red-600">
                      {hon.label}
                    </p>
                    {hon.subLabel && (
                      <IoIosArrowDown
                        className={`text-lg group-hover:text-red-600  transition-all ease-in-out duration-200 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        } `}
                      />
                    )}
                  </button>
                  {/* dropdown case1 */}
                  {isOpen && hon.subLabel && (
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 top-full mt-3 grid grid-cols-3  bg-white shadow-lg p-5 rounded-md gap-2 z-50 ${
                        Array.isArray(hon.subLabel) ? "w-[600px]" : "w-52"
                      }`}
                    >
                      {Array.isArray(hon.subLabel) &&
                        hon.subLabel.map((item, i) => {
                          return (
                            <div key={i}>
                              <p className="font-semibold ">{item.textLabel}</p>
                              <ul>
                                {item.subText.map((sub, idx) => {
                                  return (
                                    <li
                                      key={idx}
                                      className="cursor-pointer  group"
                                    >
                                      <p className="text-[13px] font-medium text-neutral-500 group-hover:translate-x-1 transform ease-in-out duration-200 hover:text-red-600 ">
                                        {sub}
                                      </p>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          );
                        })}
                      {/* case 2 */}
                      {!Array.isArray(hon.subLabel) &&
                        hon.subLabel.textLabel && (
                          <ul className="space-y-2 w-full">
                            {hon.subLabel.textLabel.map((items, index) => {
                              return (
                                <li
                                  key={index}
                                  className="w-full group cursor-pointer"
                                >
                                  <p className="text-[14px] font-medium text-neutral-500 group-hover:translate-x-1 transform ease-in-out duration-200 hover:text-red-600 whitespace-nowrap">
                                    {items}
                                  </p>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                    </div>
                  )}
                </li>
              );
            })}
            <li>
              <button
                id="tech-but"
                className="flex gap-2 items-center justify-center bg-blue-500 hover:bg-blue-400 px-4 py-1 rounded-md  cursor-pointer"
                onClick={() => setOpenTech((prev) => !prev)}
              >
                <p className="font-semibold text-neutral-100 text-sm">
                  TECHNOLOGY
                </p>
                <IoIosArrowDown
                  className={` text-lg text-neutral-100  transition-all ease-in-out duration-200 ${
                    openTech ? "rotate-180" : ""
                  }`}
                />
              </button>
            </li>
          </ul>
        </div>
        <div className="flex justify-between py-3 bg-white px-[5%] items-center lg:hidden">
          <button
            className="cursor-pointer"
            onClick={() => setShowDrawer(true)}
          >
            <RiMenu2Fill />
          </button>
          <img src={logo} alt="" className="w-64" />
          <div id="cars-mob">
            <button
              className="flex gap-2 items-center justify-center px-4 py-1 group cursor-pointer"
              onClick={() => setOpenCars((prev) => !prev)}
            >
              <AiOutlineProduct className="text-lg  group-hover:text-red-600" />
              <p className="font-semibold text-sm group-hover:text-red-600">
                CARS
              </p>
            </button>
          </div>
        </div>
      </nav>
      <Cars openCars={openCars} />
      <HondaTech openTech={openTech} />
      <DrawerHonda setShowDrawer={setShowDrawer} showDrawer={showDrawer} />
    </header>
  );
};

export default NavHonda;

const Cars = ({ openCars }) => {
  // deteksi layar
  const useScreenSize = () => {
    const [isLarge, setIsLarge] = useState(window.innerWidth >= 1024);

    useEffect(() => {
      const handleResize = () => setIsLarge(window.innerWidth >= 1024);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    return isLarge;
  };
  const isLarge = useScreenSize();

  return (
    <>
      {openCars && (
        <div className="absolute w-full">
          <div
            id="cars-show"
            className={`flex ${
              isLarge ? "fixed" : "relative"
            } bg-white rounded-md w-full overflow-hidden py-30`}
          >
            <ul className=" grid grid-cols-2 lg:grid-cols-4 w-full place-items-center  px-[10%] ">
              {HondaCars.map((item, idx) => {
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center cursor-pointer "
                  >
                    <img
                      src={item.img}
                      alt=""
                      className="hover:scale-110 w-64 transform ease-in-out duration-200"
                    />
                    <p className="font-semibold text-[14px]">{item.name}</p>
                    <p className="font-semibold text-[14px]">{item.price}</p>
                  </div>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

const HondaTech = ({ openTech }) => {
  return (
    <>
      {openTech && (
        <div className="absolute w-full  ">
          <div
            id="tech-show"
            className="fixed overflow-hidden bg-white w-full pt-30 pb-10"
          >
            <div>
              <ul className=" flex items-center justify-center gap-10">
                {HondaTek.map((imga, i) => {
                  return (
                    <i key={i} className="list-none cursor-pointer">
                      <img src={imga} alt="" className="w-64" />
                    </i>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
