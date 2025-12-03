import React from "react";
import civic from "../../assets/honda/civic-ban.jpg";

const HeroHonda = () => {
  return (
    <div>
      <section
        className="min-h-screen py-10 lg:py-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${civic})` }}
      ></section>
    </div>
  );
};

export default HeroHonda;
