import React from "react";
import sqewd from "../assets/sqew/sqewd.svg";
import { CiLocationOn } from "react-icons/ci";

const FooterTwo = () => {
  return (
    <div>
      <section className="py-5 px-[10%] text-[#013432]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] place-items-center gap-5">
          <img src={sqewd} alt="" />
          <div className="flex flex-col gap-2">
            <h5 className="text-[#013432] ">
              We can't quite see where you are right now, but find us at our two
              store
            </h5>
            <div className="flex gap-2">
              <CiLocationOn className="text-xl" />
              <p className="font-medium">
                7 Duncan St, Leeds LS1 6DQ and 75 Deansgate
              </p>
            </div>
            <div className="flex gap-2">
              <CiLocationOn className="text-xl" />
              <p className="font-medium">Manchester, M3 2BW</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FooterTwo;
