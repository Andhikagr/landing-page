import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
// import Yamaha from "./pages/Yamaha";
import "./index.css";
// import HeroLat from "./pages/Hero/HeroLat";
// import HeroAxios from "./pages/Hero/HeroAxios";
// import Pokemon from "./pages/Pokemon";
import Sqew from "./pages/Sqew/Sqew";
import About from "./pages/Sqew/About";
import Menu from "./pages/Sqew/Menu";
// import Coorporate from "./pages/Sqew/Coorporate";
// import HeroYamaha from "./pages/Hero/HeroYamaha";
// import HeroHonda from "./pages/Hero/HeroHonda";
// import Honda from "./pages/Sqew";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Sqew />
          </Layout>
        }
      />
      {/* <Route
        path="/about"
        element={
          <Layout>
            <About />
          </Layout>
        }
      />
      <Route
        path="/menu"
        element={
          <Layout>
            <Menu />
          </Layout>
        }
      /> */}
      {/* <Route
        path="/coorporate"
        element={
          <Layout>
            <Coorporate />
          </Layout>
        }
      /> */}
    </Routes>
  );
}

export default App;
