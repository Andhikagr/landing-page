import "swiper/css";
import "swiper/css/navigation";
import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { motion } from "motion/react";
import { NewsItem } from "../data/NewsItem";
import { div } from "motion/react-m";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { CiShare1 } from "react-icons/ci";
import { MdShare } from "react-icons/md";

const CardSlider = ({ items, prevClass = "", nextClass = "" }) => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const renderCard = (item, index) => (
    <div key={index} className=" mt-5  gap-3 overflow-hidden flex flex-col">
      <div className="overflow-hidden ">
        <img
          src={item.image}
          alt={item.title}
          className=" object-cover w-full h-full  hover:scale-110 transition-all ease-in-out duration-300  "
        />
      </div>

      <div className="flex flex-col gap-2">
        <h6 className="font-bold">{item.title}</h6>
        <p className="text-slate-400">{item.text}</p>
        <div className="flex gap-1 items-center justify-between">
          <div className="flex gap-1 items-center">
            <p className="font-semibold">Read More</p>
            <IoIosArrowForward />
          </div>
          <MdShare className="text-xl" />
        </div>
      </div>
    </div>
  );

  return isMobile ? (
    <div className="relative">
      <Swiper
        modules={[Navigation]}
        loop={true}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onSwiper={(swiper) => {
          // Bind custom navigation buttons
          setTimeout(() => {
            if (swiper.params) {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.destroy();
              swiper.navigation.init();
              swiper.navigation.update();
            }
          });
        }}
        spaceBetween={10}
        slidesPerView={1}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 2,
          },
        }}
      >
        {items.map((item, index) => (
          <SwiperSlide key={index}>{renderCard(item, index)}</SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute -bottom-12 left-0 flex items-center gap-2">
        <button ref={prevRef} className={prevClass}>
          <IoIosArrowBack className="cursor-pointer text-lg active:scale-110" />
        </button>
        <button ref={nextRef} className={nextClass}>
          <IoIosArrowForward className="cursor-pointer text-lg  active:scale-110" />
        </button>
      </div>
    </div>
  ) : (
    <div className="grid grid-cols-3 mt-5 gap-10  items-center justify-center">
      {items.map((item, index) => renderCard(item, index))}
    </div>
  );
};

export default CardSlider;
