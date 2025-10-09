import React, { useContext } from "react";
import Navbar from "../Components/Navbar";
import { CityContextAPI } from "../ContextAPI/CityContexAPI";

const Home = () => {
  const { city } = useContext(CityContextAPI);
  return (
    <div className="bg-[#f8f9fa]">
      
      <Navbar />


      <div className="flex justify-between px-12 py-5">
        <div>
          Home / Projects in {city} / Sector 57/ <span>Godrej Nature Plus</span>
        </div>
        <div>Last Updated On : {new Date().toLocaleDateString()}</div>
      </div>

      

    </div>
  );
};

export default Home;
