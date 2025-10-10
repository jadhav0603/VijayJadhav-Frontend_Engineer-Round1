import React, { useContext } from "react";
import logo from "../assets/Logo.png";
import userLogo from "../assets/user.jpeg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { CityContextAPI } from "../ContextAPI/CityContexAPI";
import PostBtn from "./PostBtn";
import { useNavigate } from 'react-router-dom';

let searchTime;

const Navbar = () => {
  const{searchData, setSearchData} = useContext(CityContextAPI)
  const {setCity} = useContext(CityContextAPI)

  const navigate = useNavigate()

const handleSearch= ()=>{
  navigate('/post')
}

const handleSearchInput = (e)=>{
  let value = e.target.value
  setSearchData(value)
  clearTimeout(searchTime)

  searchTime = setTimeout(()=>{
    if(value.trim()!== ""){
      navigate('/post')
    }
  },1000)

}



  return (
    <div className="justify-center bg-[#002B5C] w-[100vw] m-0 px-[10px] text-white flex items-center text-sm md:text-lg lg:text-xl text-center ">
      <div className="flex items-center justify-between" >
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
        className="bg-[#ffffff] h-6 md:h-9 w-[40vw] text-gray-600 pl-4 rounded-tr-lg rounded-br-lg outline-none"
        type="text"
        value={searchData}
        placeholder="Search"
        onChange={(e)=>handleSearchInput(e)}
      />
      <FontAwesomeIcon onClick={()=>handleSearch() } icon={faSearch} className="text-gray-500 relative right-[6vw] md:right-[3vw] " />
      </div>

      <div className="flex justify-center items-center">

      <PostBtn className="hidden md:block" />
rc
      <div className="hidden md:block h-6 md:h-9 border mx-[1.5vw] bg-white"></div>

      <div className="flex gap-1 md:gap-5 justify-center items-center">
        <img
          className="w-[3vw] h-[3vw] hidden md:block rounded-full"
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
    </div>
  );
};

export default Navbar;


