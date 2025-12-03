import React from "react";
import SlidesImages from "../../components/SlidesImage";
import { HeroSlide } from "../../data/HeroSlide";

const HeroYamaha = () => {
  return (
    <div>
      <section className="min-h-screen  py-10">
        <div className="flex ">
          <SlidesImages HeroSlide={HeroSlide} />
        </div>
      </section>
      <section className="min-h-screen "></section>
    </div>
  );
};

export default HeroYamaha;
