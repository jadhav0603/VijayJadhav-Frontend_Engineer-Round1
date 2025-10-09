import React, { useContext } from "react";
import logo from "../assets/Logo.png";
import userLogo from "../assets/user.jpeg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { CityContextAPI } from "../ContextAPI/CityContexAPI";

const Navbar = () => {

  const {setCity} = useContext(CityContextAPI)

  return (
    <div className="bg-[#002b5c] w-[100vw] m-0 px-[10px] text-white flex items-center text-sm md:text-lg lg:text-xl text-center ">
      
      <img className="px-[2vw] py-2 w-[20vw]" src={logo} alt="logo" />

      <select className="bg-[#e9ecef] text-gray-600 h-6 md:h-9 pl-2 rounded-tl-lg rounded-bl-lg outline-none text-center" 
        onChange={(e)=>setCity(e.target.value)}
      >
        <option value={"Gurgaon"}>Gurgaon</option>
        <option value={"Delhi"}>Delhi</option>
        <option value={"Noida"}>Noida</option>
        <option value={"Mumbai"}>Mumbai</option>
        <option value={"Bangalore"}>Bangalore</option>
        <option value={"Chennai"}>Chennai</option>
      </select>
      <input
        className="bg-[#ffffff] h-6 md:h-9 w-[43vw] text-gray-600 pl-4 rounded-tr-lg rounded-br-lg outline-none"
        type="text"
        placeholder="Search"
      />
      <FontAwesomeIcon icon={faSearch} className="text-gray-500 relative right-[3vw] " />

      <button className="md:ml-6 h-9 bg-[#f8f9fa] text-[#104685] font-medium px-4 rounded-lg flex items-center">
        Post Property
        <span className="hidden md:inline-block text-xs md:text-sm font-semibold bg-[#ecfbd3] px-1.5 ml-2 rounded">
          Free
        </span>
      </button>

      <div className=" hidden md:block h-6 md:h-9 border mx-[1.5vw] bg-white"></div>

      <div className="flex gap-5 justify-center items-center">
        <img
          className="hidden md:block w-[3vw] h-[3vw] rounded-full"
          src={userLogo}
          alt="user"
        />
        <div>
          <div className="w-6 md:w-8 border m-2"></div>
          <div className="w-6 md:w-8 border m-2"></div>
          <div className="w-6 md:w-8 border m-2"></div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

// import React from "react";
// import logo from "../assets/Logo.png";
// import userLogo from "../assets/user.jpeg";

// const Navbar = () => {
//   return (
//     <div className="bg-[#002b5c] w-full px-4 py-2 text-white flex items-center text-sm md:text-base">
//       {/* Logo */}
//       <img className="w-28 md:w-36" src={logo} alt="logo" />

//       {/* Location + Search wrapper */}
//       <div className="flex flex-1 ml-4 md:ml-6">
//         {/* Location select */}
//         <div className="relative">
//           <select className="appearance-none bg-[#e9ecef] text-gray-600 h-9 pl-2 pr-8 rounded-l-md text-center">
//             <option value="Gurgaon">Gurgaon</option>
//             <option value="Delhi">Delhi</option>
//             <option value="Noida">Noida</option>
//             <option value="Mumbai">Mumbai</option>
//             <option value="Bangalore">Bangalore</option>
//             <option value="Chennai">Chennai</option>
//           </select>
//           {/* Custom Arrow */}
//           <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-gray-600">
//             ▼
//           </div>
//         </div>

//         {/* Search Input */}
//         <input
//           type="text"
//           placeholder="Search"
//           className="flex-1 bg-white h-9 pl-3 rounded-r-md outline-none text-gray-500"
//         />
//       </div>

//       {/* Post Property Button */}
//       <button className="ml-4 md:ml-6 h-9 bg-[#f8f9fa] text-[#104685] font-medium px-4 rounded-lg flex items-center">
//         Post Property
//         <span className="ml-2 text-xs md:text-sm font-semibold bg-[#ecfbd3] px-2 py-0.5 rounded">
//           Free
//         </span>
//       </button>

//       {/* Divider */}
//       <div className="hidden md:block h-9 w-px bg-white mx-4"></div>

//       {/* User + Hamburger */}
//       <div className="flex items-center gap-4">
//         {/* User Avatar */}
//         <img className="w-9 h-9 rounded-full" src={userLogo} alt="user" />

//         {/* Hamburger */}
//         <div className="flex flex-col justify-center gap-1">
//           <span className="block w-6 h-0.5 bg-white"></span>
//           <span className="block w-6 h-0.5 bg-white"></span>
//           <span className="block w-6 h-0.5 bg-white"></span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;
