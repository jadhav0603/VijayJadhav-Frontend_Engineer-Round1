import React, { useContext } from "react";
import Navbar from "../Components/Navbar";
import { CityContextAPI } from "../ContextAPI/CityContexAPI";
import HomeContend from "../Components/HomeContent";
import Gallary from "../Components/Gallary";
import PostBtn from "../Components/PostBtn";
import ProjectDetails from "../Components/ProjectDetails";
import About from "../Components/About";
import Form from "../Components/Form";
import Footer from "../Components/Footer";

const Home = () => {
  const { city } = useContext(CityContextAPI);
  return (
    <div className="bg-[#f8f9fa] overflow-hidden">
      <Navbar />

      <div className="md:px-12 px-8 py-5">
        <PostBtn className="block md:hidden bg-gray-300 mb-2 w-fit" />

        <div className="flex flex-wrap justify-between npm text-lg md:text-xl">
          <div>
            Home / Projects in {city} / Sector 57 /
            <span>Godrej Nature Plus</span>
          </div>
          <div>Last Updated On : {new Date().toLocaleDateString()}</div>
        </div>

        <HomeContend />

        <Gallary />

        <ProjectDetails />
        <div className="md:flex gap-4">
          <div className="md:w-[90vw]">
            <About />
          </div>
          <div className="my-4 md:my-0"><Form /></div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;
