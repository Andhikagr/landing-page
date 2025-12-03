import React from "react";
import NavbarOne from "../components/NavbarOne";
import SlidesImages from "../components/SlidesImage";
import { HeroSlide } from "../data/HeroSlide";
import { SlideYamaha } from "../data/SlideYamaha";
import SliderYam from "../components/SliderYam";
import { Middle } from "../data/Middle";
import { div } from "motion/react-client";
import { MdArrowForward, MdArrowForwardIos } from "react-icons/md";
import { BiShareAlt } from "react-icons/bi";
import SliderBg from "../components/SliderBg";
import { Bgyam } from "../data/BgYam";
import CardSlider from "../components/CardSlider";
import { NewsItem } from "../data/NewsItem";

const Yamaha = () => {
  return (
    <div className="text-theme">
      <section className="min-h-screen  py-10">
        <div className="flex lg:fixed">
          <SlidesImages HeroSlide={HeroSlide} />
        </div>
      </section>
      <section
        id="tag"
        className=" py-10 md:py-20 px-[15%] relative z-10 bg-white"
      >
        <div className="flex items-center flex-col ">
          <h3>Product Category</h3>
        </div>
        <SliderYam
          items={SlideYamaha.map((image) => {
            return {
              image: image,
              // gunakan url yang sudah disimpan
            };
          })}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="relative group flex flex-col justify-center items-center  cursor-pointer h-full w-full mt-5"
          imageClass="group-hover:grayscale w-96 h-full  transition-all duration-500 ease-in-out "
          direction="horizontal"
        />
      </section>
      <section className="py-20 px-[5%] lg:px-[15%] z-10 bg-white relative">
        <div className="grid grid-cols-2 gap-5 place-items-center ">
          {Middle.map((mid, i) => {
            const mtMap = ["mt-0", "mt-10", "mt-0", "mt-10 "];
            return (
              <div key={i} className={`mt-0 ${mtMap[i]}`}>
                <img
                  src={mid}
                  alt=""
                  className="rounded-2xl hover:-translate-y-10 transition-all ease-in-out duration-600"
                />
              </div>
            );
          })}
        </div>
      </section>
      <section className="z-10  bg-white sticky top-20 ">
        <SliderBg
          items={Bgyam.map((image) => {
            return {
              image: image,
              // gunakan url yang sudah disimpan
            };
          })} // ambil maksimal 10 item
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
          }}
          className="group flex flex-col justify-center items-center  cursor-pointer h-full w-full  "
          imageClass="group-hover:grayscale w-full h-full transition-all duration-500 ease-in-out "
          direction="horizontal"
        />
      </section>
      <section className="min-h-screen py-10 px-[5%] lg:px-[15%] z-10 bg-white sticky -top-100">
        <div className="flex  flex-col text-blue-900">
          <h3>Latest Update</h3>
          <div>
            <CardSlider
              items={NewsItem}
              prevClass="shadow-lg p-2 rounded-xl border-2 border-slate-100"
              nextClass="shadow-lg p-2 rounded-xl border-2 border-slate-100"
            />
          </div>
          <div className="mt-10 bg-blue-900 w-fit rounded-4xl self-center py-1 px-6">
            <h5 className="text-neutral-200">View All</h5>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Yamaha;
