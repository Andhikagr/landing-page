import { ReactLenis } from "lenis/react";
// import NavYamaha from "../components/Navbar/NavYamaha";
// import NavHonda from "../components/Navbar/NavHonda";
// import NavbarOne from "../components/NavbarOne";
import NavbarTwo from "../components/NavbarTwo";

const Layout = ({ children }) => {
  return (
    <ReactLenis
      root
      options={{
        duration: 1, // durasi scroll (inertia)
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -15 * t)),
        smooth: true,
        autoRaf: true,
      }}
    >
      <div>
        <header>
          <NavbarTwo />
          {/* <NavYamaha /> */}
          {/* <NavHonda /> */}
        </header>
        <main>{children}</main>
        {/* <FloatingSqew /> */}
        <footer>{/* <FooterTwo /> */}</footer>
      </div>
    </ReactLenis>
  );
};

export default Layout;
