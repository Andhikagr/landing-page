import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { motion } from "motion/react";
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoIosArrowRoundBack,
  IoIosArrowRoundForward,
} from "react-icons/io";
import { BiArrowFromRight } from "react-icons/bi";
import { MdArrowBackIosNew, MdArrowForwardIos } from "react-icons/md";

const SliderYam = ({
  reverse,
  items,
  breakpoints,
  imageClass = "w-full h-full object-cover",
  className = "",
}) => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const renderCard = (item, index) => {
    return (
      <div key={index} className={className}>
        <div>
          <div className="  w-full  h-50   ">
            <img
              src={item.image}
              alt={item.title}
              className={imageClass}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative   ">
      <div className="clip-swiper -mx-15 md:-mx-5">
        <Swiper
          modules={[Navigation]}
          loop={true}
          // spaceBetween={-80}
          spaceBetween={-80}
          slidesPerView={1}
          speed={700}
          breakpoints={breakpoints}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onSwiper={(swiper) => {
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
        >
          {items.map((item, index) => (
            <SwiperSlide key={index}>{renderCard(item, index)}</SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Tombol prev */}
      <button
        ref={prevRef}
        className="absolute top-1/2 -left-15 md:-left-20 cursor-pointer -translate-y-1/2 z-10 p-2 bg-white shadow-xl  rounded-xl border-2 border-slate-100 "
      >
        <MdArrowBackIosNew className="text-xl text-blue-900" />
      </button>

      {/* Tombol next */}
      <button
        ref={nextRef}
        className="absolute top-1/2 -right-15 md:-right-20 cursor-pointer -translate-y-1/2 z-10 p-2 bg-white shadow-xl rounded-xl border-2 border-slate-100 "
      >
        <MdArrowForwardIos className="text-xl text-blue-900" />
      </button>
    </div>
  );
};

export default SliderYam;
