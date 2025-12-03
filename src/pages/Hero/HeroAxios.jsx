import axios from "axios";
import { div } from "motion/react-client";
import React, { useEffect, useState } from "react";

const HeroAxios = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("https://vpic.nhtsa.dot.gov/api/vehicles/GetAllMakes?format=json")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <section className="bg-amber-50 text-neutral-700 px-[10%] py-10 min-h-screen flex items-center gap-10 flex-col">
        <ul className="flex gap-10">
          {data?.Results?.map((make, idx) => {
            return (
              <div key={idx}>
                <p>{make.Make_Name}</p>
              </div>
            );
          })}
        </ul>
      </section>
    </div>
  );
};

export default HeroAxios;
