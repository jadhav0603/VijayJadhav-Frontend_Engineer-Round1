import React from "react";
import logo from "../assets/Logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <div className="bg-[#002B5C] text-[#ffffff] flex flex-col md:flex-row gap-5 w-full m-auto  justify-around px-[4vw] py-[6vw]">
      <div className="w-fit flex flex-col m-auto">
        <img className="w-[20vw]" src={logo} alt="logo" />
        <p className="flex flex-wrap">
          Transforming real eastate experiences with innovative solution and <br></br>
          customer-cemter services
        </p>
        <div className="pt-20 flex gap-2">
          <FontAwesomeIcon className="bg-[#294d76] p-2 text-sm md:text-xl rounded-lg" icon={faFacebook} />
          <FontAwesomeIcon className="bg-[#294d76] p-2 text-sm md:text-xl rounded-lg" icon={faInstagram} />
          <FontAwesomeIcon className="bg-[#294d76] p-2 text-sm md:text-xl rounded-lg" icon={faTwitter} />
        </div>
      </div>

      <div className="w-fit flex m-auto">
       <table className="w-[90vw] md:w-fit flex flex-col justify-around">
        <thead>
          <tr className="flex justify-around py-4">
          <th className="md:w-[15vw] flex justify-start">Quick Link</th>
          <th className="md:w-[15vw] flex justify-start">Explore By Locality</th>
          <th className="md:w-[15vw] flex justify-start">Get in Touch</th>
        </tr>
        </thead>
        
        <tbody>
        <tr className="flex justify-around">
          <td className="w-[15vw] flex justify-star">Home</td>
          <td className="w-[15vw] flex justify-star">Golf Course</td>
          <td className="w-[15vw] flex flex-wrap justify-star">connect@acredge.in</td>
        </tr>

        <tr className="flex justify-around">
          <td className="w-[15vw]  flex justify-star">About us</td>
          <td className="w-[15vw]  flex justify-star">Extension Road</td>
          <td className="w-[15vw] flex justify-star">+91 124 626 7865</td>
        </tr>

        <tr className="flex justify-around">
          <td className="w-[15vw] flex justify-star">Properties</td>
          <td className="w-[15vw]  flex justify-star">Drarka ExpressWay</td>
          <td className="w-[15vw]  flex justify-star">Corporate Office:Two Horizon Center, DLF Phase 5</td>
        </tr>

        <tr className="flex justify-around">
          <td className="w-[15vw]  flex justify-star">Services</td>
          <td className="w-[15vw]  flex justify-star">South Gurgaon</td>
          <td className="w-[15vw]  flex justify-star">Golf Course Road</td>
        </tr>

        <tr className="flex justify-around">
          <td className="w-[15vw]  flex justify-star">contact US</td>
          <td className="w-[15vw]  flex justify-star">MG Road</td>
          <td className="w-[15vw]  flex justify-star">Gurugram, Haryana 122002, IN</td>
        </tr> 
        </tbody>
       </table>

      </div>
    </div>
  );
};

export default Footer;
