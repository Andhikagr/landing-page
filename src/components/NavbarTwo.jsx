import React, { useEffect, useState } from "react";
import sqew from "../assets/sqew/sqew.svg";
import { MdMenu } from "react-icons/md";
import { TopMenu } from "../data/Sqew";
import FloatingCircleMenu from "./FloatingCircleMenu";
import { useLocation } from "react-router-dom";

const NavbarTwo = () => {
  const [hoveredMenu, setHoveredMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation(); // hook react-router-dom
  const currentUrl = location.pathname; // path saat ini

  useEffect(() => {
    const handleScroll = () => {
      const isSmall = window.innerWidth <= 1024;
      // const url = "/";
      const isNot = ["/about", "/menu", "/coorporate"].some((path) =>
        currentUrl.startsWith(path)
      );

      if (isNot) {
        // Search -> selalu scrolled true seperti small screen
        setScrolled(true);
        return;
      }

      // Semua halaman lain termasuk /, /profile, /kegiatan, /guru, /about, dll
      if (isSmall) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    handleScroll(); // cek awal saat page load
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll); // cek juga saat resize
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [currentUrl]);

  return (
    <header>
      <nav className="font-[Poppins] text-neutral-100 w-full ">
        <div
          className={`fixed  flex justify-between w-full px-[5%] py-5 z-9999 ${
            scrolled ? "bg-[#013432]" : " bg-transparent"
          }`}
        >
          <img src={sqew} alt="" className="w-40" />
          <ul className="hidden lg:flex gap-5 mr-12 xl:mr-8">
            {TopMenu.map((item, i) => {
              const isSpecial = item.Menu === "ORDER NOW";
              return (
                <li
                  key={i}
                  className="list-none relative"
                  onMouseEnter={() => setHoveredMenu(item.Menu)}
                  onMouseLeave={() => setHoveredMenu(null)}
                >
                  <div
                    className={`rounded-xl cursor-pointer  py-4 w-56 text-center border-2 transition-all duration-300
                      ${
                        isSpecial
                          ? "bg-neutral-100 text-[#013432] border-neutral-100 hover:text-neutral-100 hover:bg-[#013432] "
                          : "border-neutral-100 text-neutral-100 hover:bg-neutral-100 hover:text-[#013432]"
                      }
                    `}
                  >
                    <a
                      href={item.href ? item.href : item.path}
                      target={item.href ? "_blank" : "_self"}
                      rel={item.href ? "noopener noreferrer" : ""}
                    >
                      <h5>{item.Menu}</h5>
                    </a>
                  </div>
                  <div className="absolute top-full  left-0 w-full h-3 bg-transparent"></div>

                  {item.Submenu && (
                    <ul
                      className={`absolute top-full  mt-3 bg-white shadow-md rounded-md overflow-hidden transition-all duration-500  z-50 items-center transform origin-top p-4 w-full flex flex-col gap-1  ${
                        hoveredMenu === item.Menu
                          ? "opacity-100 scale-y-100 pointer-events-auto"
                          : "opacity-0 scale-y-0 pointer-events-none "
                      }`}
                    >
                      <h5 className="text-[#013432] underline mb-2 font-bold">
                        {item.Label}
                      </h5>
                      {item.Submenu.map((sub, i) => {
                        return (
                          <li key={i} className="list-none flex  ">
                            <h6 className="font-semibold text-[#013432]">
                              {sub}
                            </h6>
                          </li>
                        );
                      })}
                      <h6 className="text-[#013432] underline my-2 font-bold">
                        {item.Subtitle}
                      </h6>
                      <img src={item.image} alt="" className="w-[50%]" />
                    </ul>
                  )}
                </li>
              );
            })}

            <FloatingCircleMenu
              items={[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Menu", href: "menu" },
                { label: "Corporate", href: "/coorporate" },
              ]}
              position="right-top"
              bgColor="bg-neutral-100"
              textColor="text-[#013432]"
            />
          </ul>
          <FloatingCircleMenu
            items={[
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
              { label: "Menu", href: "menu" },
              { label: "Corporate", href: "/coorporate" },
            ]}
            position="right-top"
            bgColor="bg-neutral-100"
            textColor="text-[#013432]"
          />
        </div>
      </nav>
    </header>
  );
};

export default NavbarTwo;
