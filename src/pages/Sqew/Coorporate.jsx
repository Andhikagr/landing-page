import React from "react";
import { BusinessMeals, OfficeLunch } from "../../data/Sqew";
import AnimateIn from "../../components/AnimateIn";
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
import carry from "../../assets/sqew/carry.webp";

const Coorporate = () => {
  return (
    <div>
      <section className="bg-[#013432] flex  w-full z-0 text-neutral-100 overflow-hidden min-h-screen pt-40 pb-20 px-[5%]">
        <div className="flex flex-col gap-10">
          <AnimateIn direction="up" duration={1} scale scaleFrom={0.3}>
            <h2 className="lg:text-[12rem] font-[Russo_One]  text-outline">
              FUEL YOUR
              <span className="text-neutral-100"> WORKPLACE</span>
            </h2>
          </AnimateIn>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 mt-10 place-items-center">
            <div className="flex flex-col gap-5">
              {OfficeLunch.map((ab, i) => {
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
            <div className="flex flex-col items-center gap-2 justify-center">
              <AnimateIn
                duration={1}
                direction="up"
                className="w-[80%]"
                scale
                scaleFrom={0.3}
              >
                <img
                  src={sqew2}
                  alt=""
                  className="w-[20%] self-center justify-self-center"
                />
              </AnimateIn>
              <AnimateIn direction="up" duration={1}>
                <h2 className=" text-neutral-100 font-[Russo_One] text-center  ">
                  YOU'VE NEVER
                </h2>
              </AnimateIn>
              <AnimateIn direction="up" duration={1}>
                <h2 className=" text-neutral-100  font-[Russo_One]">
                  HAD IT LIKE
                </h2>
              </AnimateIn>
              <AnimateIn direction="up" duration={1}>
                <h2 className=" text-neutral-100  font-[Russo_One]">THIS</h2>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>
      <section className="px-[5%] py-20">
        <div className="flex flex-col gap-10 items-center justify-center ">
          <h2 className="text-[#013432] text-shadow-lg">THE DETAILS</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
          {BusinessMeals.map((ab, i) => {
            const Tag = ab.type;
            return (
              <AnimateIn duration={1} delay={0.3 * i} direction="up">
                <Tag
                  key={i}
                  className="text-[#013432] leading-relxed text-center"
                >
                  {ab.text}
                </Tag>
              </AnimateIn>
            );
          })}
        </div>
        <AnimateIn
          direction="up"
          duration={1}
          scale
          scaleFrom={0.3}
          className="rounded-2xl"
        >
          <img src={carry} alt="" className="rounded-2xl" />
        </AnimateIn>
      </section>
    </div>
  );
};

export default Coorporate;
