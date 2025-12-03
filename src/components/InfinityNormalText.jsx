import React from "react";

const InfiniteNormalText = ({ items, speed = 80, animate = false }) => {
  const repeatedItems = [...items, ...items]; // duplikasi biar infinite smooth
  // Kata yang mau di-highlight

  return (
    <div className="relative w-full overflow-hidden bg-[#013432] py-3 ">
      <div
        className=" flex items-center  whitespace-nowrap animate-scroll"
        style={{ width: "max-content", animationDuration: `${speed}s` }}
      >
        {repeatedItems.map((item, i) => {
          return (
            <h5 key={i} className="flex-none mx-5  text-neutral-100  ">
              {item}
            </h5>
          );
        })}
      </div>
    </div>
  );
};

export default InfiniteNormalText;
