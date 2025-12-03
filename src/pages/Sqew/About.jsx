import React from "react";
import sqb1 from "../../assets/sqew/sqewb-1.webp";
import story from "../../assets/sqew/story.webp";
import { AboutOrigin, FounderStory } from "../../data/Sqew";
import AnimateIn from "../../components/AnimateIn";
import { div } from "motion/react-client";

const About = () => {
  const labelText = [
    {
      text: "KEEP IT REAL. ",
    },
    {
      text: "KEEP IT EXTRAORDINARY.  ",
    },
    {
      text: "KEEP IT SQEW. ",
    },
  ];
  return (
    <div>
      <section className="bg-[#013432] flex  w-full z-0 text-neutral-100 overflow-hidden min-h-screen pt-40 pb-20 px-[5%]">
        <div className="flex flex-col gap-10">
          <AnimateIn scale scaleFrom={0.3} direction="up" duration={1}>
            <h2 className="lg:text-[12rem] font-[Russo_One]  text-outline">
              ABOUT
              <span className="text-neutral-100"> US</span>
            </h2>
          </AnimateIn>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10">
            <div className="flex flex-col gap-5">
              {AboutOrigin.map((ab, i) => {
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
            <AnimateIn
              direction="up"
              duration={1}
              scale
              scaleFrom={0.3}
              className="rounded-2xl"
            >
              <img src={sqb1} alt="" className="rounded-2xl" />
            </AnimateIn>
          </div>
        </div>
      </section>
      <section className="bg-neutral-100  w-full z-0 text-neutral-100 overflow-hidden py-20 px-[5%] flex items-center justify-center">
        <div>
          {labelText.map((lab, i) => {
            return (
              <AnimateIn key={i} direction="up" duration={1} delay={0.3 * i}>
                <h3 className="text-[#013432] text-center font-bold max-w-[800px]">
                  {lab.text}
                </h3>
              </AnimateIn>
            );
          })}
        </div>
      </section>
      <section className="bg-[#013432] flex  w-full z-0 text-neutral-100 overflow-hidden min-h-screen pt-40 pb-20 px-[5%]">
        <div className="flex flex-col gap-10 items-center">
          <AnimateIn direction="up" duration={1}>
            <h2 className="lg:text-[7rem] font-[Russo_One]  text-outline">
              OUR STORY
              <span className="text-neutral-100"> TRUE GRIT</span>
            </h2>
          </AnimateIn>
          <AnimateIn
            direction="up"
            duration={1}
            className="flex flex-col items-center justify-center gap-10 max-w-[1000px]"
          >
            {FounderStory.map((found, i) => {
              return (
                <AnimateIn key={i} direction="up" duration={1} delay={0.3 * i}>
                  <h4 className="text-center">{found.label}</h4>
                </AnimateIn>
              );
            })}
          </AnimateIn>
          <AnimateIn direction="up" duration={1} scale scaleFrom={0.3}>
            <img
              src={story}
              alt=""
              className="w-[50%] self-center justify-self-center flex"
            />
          </AnimateIn>
        </div>
      </section>
    </div>
  );
};

export default About;
