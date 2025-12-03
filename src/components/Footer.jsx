import React, { useState } from "react";
import logo1 from "../assets/logo.svg";
import { FooterMenu } from "../data/FooterMenu";
import { div, li } from "motion/react-client";
import { FaRegSquareMinus, FaXTwitter } from "react-icons/fa6";
import {
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaRegPlusSquare,
  FaYoutube,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  const social = [
    <FaXTwitter />,
    <FaInstagram />,
    <FaFacebook />,
    <FaYoutube />,
  ];

  const [openSubMobile, setOpenSubMobile] = useState(false);
  const toggleSubmenu = (index) => {
    setOpenSubMobile(openSubMobile === index ? null : index);
  };
  return (
    <>
      <footer className="bg-[#060B18]  relative z-10 px-[5%] py-10 text-white">
        <div className="flex flex-col gap-5 ">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_4fr] gap-x-5 gap-y-10">
            <div className="flex flex-col items-start md:items-center gap-2">
              <img src={logo1} alt="" className="w-50 md:w-full" />
              <div className="flex flex-col gap-2"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-2 px-2 ">
              {FooterMenu.map((item, index) => {
                return (
                  <div key={index}>
                    <div className="flex justify-between items-center md:block">
                      <h6 className="text-white">{item.Menu}</h6>

                      {/* Icon untuk mobile */}
                      {openSubMobile === index ? (
                        <span
                          className="md:hidden cursor-pointer text-white"
                          onClick={() => toggleSubmenu(index)}
                        >
                          <FaRegSquareMinus />
                        </span>
                      ) : (
                        <FaRegPlusSquare
                          className="md:hidden cursor-pointer"
                          onClick={() => toggleSubmenu(index)}
                        />
                      )}
                    </div>

                    <ul>
                      {item.Submenu.map((sub, subIndex) => {
                        return (
                          <li
                            key={subIndex}
                            className={` text-white hover:text-red-600
                        md:flex
                        ${openSubMobile === index ? "flex" : "hidden"} 
                        flex-col gap-1 md:block`}
                          >
                            <a href="" className="text-[12px] text-neutral-400">
                              {sub}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <div className="flex justify-center gap-10 ">
              <div className="flex flex-col gap-2 ">
                <h6>Help Center</h6>
                <div className="bg-blue-900 py-2 px-3 flex flex-col gap-2 rounded-xl">
                  <div className="flex gap-2 items-center">
                    <FaPhone className="bg-white text-theme p-1 text-2xl rounded-full" />
                    <p>021 2457 5555</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <MdEmail className="bg-white text-theme p-1 text-2xl rounded-full" />
                    <p className="text-[12px]">
                      contact_center@yamaha-motor.co.id
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h5>Follow Our Channel</h5>
                <div className="flex gap-2 h-fit">
                  {social.map((soc) => {
                    return (
                      <div
                        key={soc}
                        className="bg-neutral-100 p-2 text-2xl text-theme rounded-full cursor-pointer hover:bg-red-600 hover:text-neutral-100 transition-all duration-200 ease-in-out"
                      >
                        {soc}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-10">
            <h6>General Privacy Policy</h6>
            <h6>Recruitment Privacy Policy</h6>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
