import React, { useState } from "react";
import sqew from "../../assets/sqew/sqew.svg";
import sqew0 from "../../assets/sqew/sq-0.webp";
import sqew1 from "../../assets/sqew/sq-1.webp";
import sqew2 from "../../assets/sqew/sq-2.webp";
import sqew3 from "../../assets/sqew/sq-3.webp";
import sqew4 from "../../assets/sqew/sq-4.webp";
import sqew5 from "../../assets/sqew/sq-5.webp";
import sqew6 from "../../assets/sqew/sq-6.webp";
import sqew7 from "../../assets/sqew/sq-7.png";
import sqewd from "../../assets/sqew/sqewd.svg";
import sqb from "../../assets/sqew/sqb.webp";
import { div, img } from "motion/react-client";
import {
  AboutHome,
  Discover,
  ListMenu,
  ListPeople,
  TextRoll1,
  TextRoll2,
  TextRoll3,
} from "../../data/Sqew";
import InfiniteText from "../../components/InfinityText";
import AnimateIn from "../../components/AnimateIn";
import { CiLocationOn } from "react-icons/ci";

const Sqew = () => {
  const [hover, setHover] = useState(false);

  const [hoverIndex, setHoverIndex] = useState(false);

  return (
    <div className="">
      <section className=" bg-[#013432] flex  w-full z-0 text-neutral-100 overflow-hidden">
        <div className="flex flex-col  w-full h-full z-0 ">
          <div className="flex justify-between ">
            <img src={sqew1} alt="" className="-rotate-25  -ml-30 w-[900px]" />
            <img src={sqew6} alt="" className=" pr-[5%] " />
          </div>
          <img src={sqew} alt="" className="w-[50%] self-center" />
          <div className="flex items-center justify-between -mt-[8%] px-[5%]">
            <img src={sqew2} alt="" className=" w-[45%] " />
            <div className="flex flex-col justify-end items-end ">
              <img src={sqew4} alt="" className="  w-[50%] mr-10 " />
              <AnimateIn direction="up" duration={1}>
                <h6 className="max-w-[470px] text-right">
                  We saw a need for better, more authentic shawarma in the UK.
                  We take our inspiration from the rich culinary traditions of
                  the Levant, a region in the eastern Mediterranean that
                  includes Syria, Jordan, Lebanon and Palestine.
                </h6>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>
      <section className=" bg-[#013432] py-20 px-[5%]">
        <div className="grid grid-cols-1 place-items-center xl:flex items-center justify-center">
          <div className="flex flex-col items-center justify-center">
            <AnimateIn direction="up" duration={1} delay={0.3}>
              <h1 className=" text-[#013432] font-[Russo_One]  text-outline ">
                NEXTLEVEL
              </h1>
            </AnimateIn>
            <AnimateIn direction="up" duration={1} delay={0.5}>
              <h1 className=" text-neutral-100 xl:-mt-5 font-[Russo_One]  ">
                SHAWARMA
              </h1>
            </AnimateIn>
          </div>
          <AnimateIn
            direction="up"
            duration={1}
            className="w-full xl:w-[30%]"
            scale
            scaleFrom={0.3}
          >
            <img src={sqew3} alt="" className="" />
          </AnimateIn>
        </div>
      </section>
      <section className="min-h-screen bg-[#013432]  px-[5%] text-neutral-100">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_2fr] gap-10 place-items-center">
          <div className="flex flex-col gap-5">
            {AboutHome.map((ab, i) => {
              const Tag = ab.type;
              return (
                <AnimateIn duration={1} delay={0.3 * i} direction="up">
                  <Tag key={i} className="text-white leading-relxed">
                    {ab.text}
                  </Tag>
                </AnimateIn>
              );
            })}
          </div>
          <div className="flex flex-col items-center gap-2">
            <AnimateIn direction="up" duration={1}>
              <h1 className=" text-neutral-100 font-[Russo_One]  ">THE</h1>
            </AnimateIn>
            <AnimateIn direction="up" duration={1}>
              <h1 className=" text-neutral-100  font-[Russo_One]">AUTHENTIC</h1>
            </AnimateIn>
            <AnimateIn direction="up" duration={1}>
              <h1 className=" text-neutral-100  font-[Russo_One]">ONE</h1>
            </AnimateIn>
            <AnimateIn
              duration={1}
              direction="up"
              className="w-[80%]"
              scale
              scaleFrom={0.3}
            >
              <img src={sqew1} alt="" />
            </AnimateIn>
          </div>
        </div>
      </section>
      <section className="min-h-screen bg-[#013432]  px-[5%] py-20 text-neutral-100">
        <AnimateIn direction="up" duration={1}>
          <h2 className=" font-[Russo_One] text-[#013432]   text-outline mb-30 ">
            WHAT'S ON
            <span className="text-white"> THE MENU</span>
          </h2>
        </AnimateIn>
        <div className="flex flex-col gap-12 relative">
          {/* item 1 */}
          <div className="flex justify-between  px-[5%] items-center hover:bg-white/20 cursor-pointer transition-all duration-800 ease-in-out group gap-10 py-5 ">
            <AnimateIn duration={1} direction="up" className="flex flex-col">
              <h3 className=" font-[Russo_One] font-medium text-white transition-all duration-800 ease-in-out translate-y-8 group-hover:-translate-y-1">
                KHOBEZ WRAP
              </h3>
              <h6 className="opacity-0  group-hover:opacity-100 group-hover:translate-y-1  transition-all ease-in-out duration-600">
                Award Winning - Lebanese Flatbread with a choice of filling
                salad and sauce
              </h6>
            </AnimateIn>
            <div>
              <img
                id="item-1"
                src={sqew1}
                alt=""
                className={`absolute top-25 right-0 xl:relative w-[600px] xl:top-0 -rotate-6 transition-all duration-500 ${
                  hover ? "opacity-0" : "opacity-100"
                }`}
              />
            </div>
          </div>
          <div className="absolute top-[40%] right-0 border-2 border-neutral-100 rounded-xl -rotate-6 overflow-hiddenl">
            <img src={sqew0} alt="" className=" w-20 rounded-xl " />
          </div>
          {/* item 2 */}
          <div
            className="flex justify-between  px-[5%] items-center hover:bg-white/20 cursor-pointer transition-all duration-600 ease-in-out group gap-10 mt-20 xl:mt-0 py-5"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <AnimateIn duration={1} direction="up" className="flex flex-col ">
              <h3 className=" font-[Russo_One] font-medium text-white transition-all duration-800 ease-in-out translate-y-8 group-hover:-translate-y-1">
                DURUM WRAP
              </h3>
              <h6 className="opacity-0  group-hover:opacity-100 group-hover:translate-y-1  transition-all ease-in-out duration-800">
                Award Winning - Lebanese Flatbread with a choice of filling
                salad and sauce
              </h6>
            </AnimateIn>
            <img
              id="item2"
              src={sqew1}
              alt=""
              className={`absolute -bottom-30 right-0 xl:relative md:-bottom-40 xl:bottom-0 w-[600px] rotate-6 transition-all duration-500 ${
                hover ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>
      </section>
      {/*  */}
      <section className="min-h-screen bg-[#013432]  px-[5%] text-neutral-100 py-20 ">
        <div className="flex items-center text-center w-full justify-center flex-col gap-10">
          <span className="h-0.5 w-full bg-neutral-50/10"></span>
          <AnimateIn direction="up" duration={1}>
            <h5 className="max-w-[780px]">
              Did you know? We also serve our shawarma on a small Lebanese
              flatbread – perfect for a lighter lunch or when you want all the
              flavor in a smaller portion.
            </h5>
          </AnimateIn>
          <span className="h-0.5 w-full bg-neutral-50/10"></span>
        </div>
        <div className="flex flex-col   mt-20">
          {ListMenu.map((item, index) => {
            let imageOpacity = "opacity-100";
            if (hoverIndex !== null) {
              if (index < hoverIndex) {
                // item atas menghilang ketika item bawah di-hover
                imageOpacity = "opacity-0";
              } else if (index === hoverIndex) {
                // item yang di-hover tampil
                imageOpacity = "opacity-100";
              } else {
                imageOpacity = "opacity-0";
              }
            }
            return (
              <div
                key={index}
                className="flex justify-between px-[5%] items-center hover:bg-white/20 cursor-pointer transition-all duration-800 ease-in-out group gap-10 py-10"
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(false)}
              >
                <AnimateIn
                  direction="up"
                  duration={1}
                  delay={0.3 * index}
                  className="flex flex-col"
                >
                  <h3 className=" font-[Russo_One] text-white transition-all duration-800 ease-in-out translate-y-8 group-hover:-translate-y-1 tracking-wider">
                    {item.label}
                  </h3>

                  <h6 className="opacity-0 group-hover:opacity-100 group-hover:translate-y-1 transition-all duration-800">
                    {item.text}
                  </h6>
                </AnimateIn>

                <img
                  src={item.img}
                  alt={item.label}
                  className={`absolute right-[5%] w-[350px] transition-all duration-500 ${
                    index % 2 === 0 ? "-rotate-6" : "rotate-6"
                  } ${imageOpacity}`}
                />
              </div>
            );
          })}
        </div>
      </section>
      <section className=" bg-[#013432]   px-[5%] text-neutral-100 pt-10 ">
        <div className="flex flex-col gap-15 w-full ">
          <span className="h-0.5 w-full bg-neutral-50/10"></span>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            <AnimateIn
              direction="left"
              duration={1}
              className="flex flex-col gap-10"
            >
              <h2 className="text-[4rem]   text-neutral-100 tracking-tighter  ">
                BASES & FILLINGS
              </h2>
              <div className="grid grid-cols-1 xl:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <h6>- Hummous</h6>
                  <h6>- Toum</h6>
                  <h6>- Spicy Garlic</h6>
                </div>
                <div className="flex flex-col gap-2">
                  <h6>- Lamb Shawarma</h6>
                  <h6>- Chicken Shawarma</h6>
                  <h6>- Mixed Shawarmac</h6>
                  <h6>- House Falafel</h6>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn
              duration={1}
              direction="right"
              className="flex flex-col gap-10"
            >
              <h2 className="text-[4rem]   text-neutral-100 tracking-tighter  ">
                SIDES
              </h2>
              <div className="flex flex-col gap-2">
                <h6>- Fries</h6>
                <h6>- Rice bowl</h6>
                <h6>- Lebanese Falafel</h6>
              </div>
            </AnimateIn>
          </div>
          <span className="h-0.5 w-[55%] bg-neutral-50/10"></span>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            <AnimateIn
              direction="left"
              duration={1}
              className="flex flex-col gap-10"
            >
              <h2 className="text-[4rem]   text-neutral-100 tracking-tighter  ">
                SALAD
              </h2>
              <div className="grid grid-cols-2">
                <div className="flex flex-col gap-2">
                  <h6>- Lettuce</h6>
                  <h6>- Parsley & Sumac Onion</h6>
                  <h6>- House Pickled Cabbage</h6>
                  <h6>- Pickled Cucumbers</h6>
                </div>
                <div className="flex flex-col gap-2">
                  <h6>- Pickled Turnips</h6>
                  <h6>- Tomatoes</h6>
                </div>
              </div>
            </AnimateIn>
            <AnimateIn
              duration={1}
              direction="right"
              className="flex flex-col gap-10"
            >
              <h2 className="text-[4rem]   text-neutral-100 tracking-tighter  ">
                SIDES
              </h2>
              <div className="flex flex-col gap-2">
                <h6>- Cool Drinks</h6>
                <h6>- Karak Chai</h6>
              </div>
            </AnimateIn>
          </div>
          <span className="h-0.5 w-[85%] bg-neutral-50/10"></span>
          <div className="flex flex-col md:flex-row justify-between w-full gap-10">
            <AnimateIn
              duration={1}
              direction="left"
              className="flex flex-col gap-10"
            >
              <h2 className="text-[4rem]   text-neutral-100 tracking-tighter  ">
                SAUCES
              </h2>
              <div className="flex flex-col gap-2">
                <h6>- Tahini</h6>
                <h6>- Pomegranate Molasses</h6>
                <h6>- Hot Harissa</h6>
              </div>
            </AnimateIn>
            <AnimateIn
              direction="right"
              duration={1}
              className="flex gap-0 md:gap-5 justify-center md:justify-end w-full"
            >
              <img src={sqew4} alt="" className="h-20 md:h-[40%]" />
              <img
                src={sqew5}
                alt=""
                className="h-20 md:h-[40%] translate-y-5 md:translate-y-15"
              />
              <img src={sqew6} alt="" className="h-20 md:h-[40%] " />
            </AnimateIn>
          </div>
        </div>
      </section>
      <section className=" bg-[#013432]  px-[5%]  text-neutral-100 py-20 md:py-0">
        <AnimateIn direction="up" duration={1}>
          <h2 className=" font-[Russo_One] text-[#013432]   text-outline mb-10 ">
            MEET THE
            <span className="text-white"> CREW</span>
          </h2>
        </AnimateIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5  justify-items-center text-neutral-100">
          {ListPeople.map((p, i) => {
            return (
              <AnimateIn
                direction="up"
                duration={1}
                delay={0.3 * i}
                key={i}
                className="flex flex-col gap-5 items-center justify-center"
              >
                <img src={p.img} alt="" />
                <div className="flex flex-col gap-2 items-center">
                  <h3 className="font-[Russo_One] tracking-widest">
                    {p.label}
                  </h3>
                  <h5 className="">{p.text}</h5>
                </div>
              </AnimateIn>
            );
          })}
        </div>
        <div className="bg-neutral-100 mt-10 w-fit py-4 px-15 rounded-2xl">
          <h5 className="text-[#013432] tracking-tighter  ">WORK WITH US</h5>
        </div>
      </section>
      <section className=" bg-[#013432]  px-[5%]  text-neutral-100 py-20 ">
        <div className="flex flex-col gap-10">
          <AnimateIn direction="up" duration={1}>
            <h2 className=" font-[Russo_One] text-[#013432]   text-outline  tracking-wider ">
              DISCOVER
              <span className="text-white tracking-wider"> SQEW</span>
            </h2>
          </AnimateIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="flex flex-col gap-5">
              <div className="flex flex-col">
                {Discover.slice(0, 3).map((dis, i) => {
                  const Tagline = dis.type;
                  return (
                    <AnimateIn direction="up" duration={1} delay={0.3 * i}>
                      <Tagline key={i} className="text-white leading-relxed">
                        {dis.text}
                      </Tagline>
                    </AnimateIn>
                  );
                })}
              </div>
              <AnimateIn
                direction="up"
                duration={1}
                className="flex flex-col gap-5"
              >
                {Discover.slice(3).map((dis, i) => {
                  const Tagline = dis.type;
                  return (
                    <Tagline key={i} className="text-white leading-relxed">
                      {dis.text}
                    </Tagline>
                  );
                })}
              </AnimateIn>
            </div>
            <AnimateIn
              direction="up"
              scale
              scaleFrom={0.3}
              duration={1}
              className="rounded-xl h-[80%] flex justify-center md:justify-end"
            >
              <img src={sqb} alt="" className="rounded-xl h-full" />
            </AnimateIn>
          </div>
        </div>
        <div className="bg-neutral-100 mt-10 w-fit py-4 px-15 rounded-2xl">
          <h5 className="text-[#013432] tracking-tighter  ">ABOUT US</h5>
        </div>
      </section>
      <section className=" bg-[#013432] h-full w-full text-neutral-100  overflow-hidden">
        <div className="flex flex-col py-10 text-white ">
          <InfiniteText items={TextRoll1} speed={50} />
          <InfiniteText items={TextRoll2} speed={80} />
          <InfiniteText items={TextRoll3} speed={110} />
        </div>
      </section>
      <div className=""></div>
    </div>
  );
};

export default Sqew;
