import React, { useEffect, useState } from "react";
import { AiOutlineProduct } from "react-icons/ai";
import { IoLocationOutline } from "react-icons/io5";
import { MdArrowForwardIos, MdArrowBackIosNew } from "react-icons/md";

const buttonLine = [
  { icon: <AiOutlineProduct />, label: "Product" },
  { icon: <IoLocationOutline />, label: "Dealer" },
  { icon: <AiOutlineProduct />, label: "Credit" },
  { icon: <AiOutlineProduct />, label: "Consultation" },
  { icon: <AiOutlineProduct />, label: "Service" },
];

const FloatingButtonItem = ({ icon, label }) => (
  <div className="flex flex-col items-center cursor-pointer text-white">
    <span className="text-2xl">{icon}</span>
    <p className="text-[12px]">{label}</p>
  </div>
);

const Floating = () => {
  const [openButton, setOpenButton] = useState(true);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Floating MENU */}
      {isMobile ? (
        <div
          className="fixed z-50 flex flex-col items-center cursor-pointer transition-all duration-300 ease-in-out"
          style={{
            height: openButton ? "480px" : "40px",
            width: openButton ? "80px" : "40px",
            borderRadius: openButton ? "50px 0 50px 0" : "80px 0 0 80px",
            right: openButton ? "20px" : "-5px",
            top: "60%",
            transform: "translateY(-50%)",
            background: "linear-gradient(270deg, #23409b 10%, #092274 90%)",
            justifyContent: openButton ? "space-between" : "center",
            padding: openButton ? "45px 0" : "0",
            overflow: "hidden",
            cursor: "pointer",
          }}
          onClick={() => setOpenButton(!openButton)}
        >
          {openButton &&
            buttonLine.map((item, i) => (
              <FloatingButtonItem key={i} {...item} />
            ))}
          {openButton ? (
            <MdArrowForwardIos className="text-xl text-white" />
          ) : (
            <MdArrowBackIosNew className="text-xl text-white" />
          )}
        </div>
      ) : (
        <div className="fixed bottom-0 w-full z-20 bg-linear-to-r from-blue-800 to-blue-950 text-white rounded-t-3xl">
          <div className="flex w-full py-3">
            {buttonLine.map((item, i) => (
              <div key={i} className="flex flex-col items-center w-full">
                <span className="text-2xl">{item.icon}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Floating;
