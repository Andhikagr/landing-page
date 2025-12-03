import React, { useState } from "react";
import sqewd from "../assets/sqew/sqewd.svg";
import InfiniteNormalText from "./InfinityNormalText";
import { a } from "motion/react-client";

const FloatingCircleMenu = ({
  items = [],
  position = "right-top",
  bgColor = "bg-neutral-100",
  textColor = "text-[#013432]",
}) => {
  const [open, setOpen] = useState(false);

  const positions = {
    "right-top": "top-3 right-10 md:top-5 md:right-5",
    "right-bottom": "right-5 bottom-5",
    "left-top": "left-5 top-3 md:top-5",
    "left-bottom": "left-5 bottom-5",
  };

  const transformOrigin = {
    "right-top": "top right",
    "right-bottom": "bottom right",
    "left-top": "top left ",
    "left-bottom": "bottom left",
  };
  const orderNow = ["Order Now", "Order Now", "Order Now", "Order Now"];

  return (
    <div className={`${positions[position]} fixed z-50 flex `}>
      <div
        className="relative"
        style={{ transformOrigin: transformOrigin[position] }}
      >
        {/* Menu Container */}
        <div
          className={`relative shadow-xl overflow-hidden transition-all duration-500 ease-in-out  ${
            open
              ? "h-[450px] w-[400px] rounded-4xl"
              : "h-14 w-14 md:h-16 md:w-16 rounded-2xl md:rounded-4xl"
          } ${bgColor}`}
          style={{ transitionProperty: "width, height, border-radius" }}
        >
          {/* Toggle Button */}
          <button
            onClick={() => setOpen(!open)}
            className="absolute top-1 md:top-2 right-1 md:right-2 w-12 h-12 flex items-center justify-center z-30 cursor-pointer"
          >
            <div className="relative w-6 h-6 flex flex-col justify-center items-center gap-1">
              <span
                className={`block h-1 w-full bg-[#013432] rounded transition-all duration-500 ${
                  open ? "rotate-45 absolute top-1/2 -translate-y-1/2" : ""
                }`}
              ></span>
              <span
                className={`block h-1 w-full bg-[#013432] rounded transition-all duration-500 ${
                  open ? "-rotate-45 absolute top-1/2 -translate-y-1/2" : ""
                }`}
              ></span>
            </div>
          </button>

          {/* Content */}
          <div className="flex flex-col py-8  w-full h-full gap-6">
            <div
              className={`flex flex-col  gap-2 transition-all duration-500 ${
                open
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-90 pointer-events-none"
              }`}
            >
              <img src={sqewd} alt="Logo" className="w-[60%] px-6" />
            </div>
            <div
              className={`transition-all duration-500 ${
                open
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-90 pointer-events-none"
              }`}
            >
              <span className="block h-0.5 w-full bg-stone-200"></span>
            </div>
            <div className="flex flex-col gap-2 px-2">
              {items.map((item, i) => (
                <a href={item.href}>
                  <div
                    key={i}
                    className={`flex py-2 ${textColor} transition-all duration-200  cursor-pointer hover:translate-x-2  hover:bg-stone-200/50  px-5 rounded-xl`}
                  >
                    <h5>{item.label}</h5>
                  </div>
                </a>
              ))}
            </div>
            <div>
              <InfiniteNormalText items={orderNow} speed={10} animate={open} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingCircleMenu;
