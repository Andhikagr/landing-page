import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";

const SliderBg = ({
  items,
  breakpoints,
  imageClass = "w-full h-full object-cover",
  className = "",
}) => {
  const renderCard = (item, index) => {
    return (
      <div key={index} className={className}>
        <div className="w-full h-full">
          <img
            src={item.image}
            alt={item.title}
            className={imageClass}
            loading="lazy"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      <div className="">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          spaceBetween={-80}
          slidesPerView={1}
          speed={700}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={breakpoints}
        >
          {items.map((item, index) => (
            <SwiperSlide key={index}>{renderCard(item, index)}</SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SliderBg;
