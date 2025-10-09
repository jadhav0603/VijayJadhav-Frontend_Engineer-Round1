import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExpand, faCertificate } from "@fortawesome/free-solid-svg-icons";
import { faBuilding, faHandshake } from "@fortawesome/free-regular-svg-icons";

const ProjectDetails = () => {
  return (
    <div className="bg-blue-50 border border-gray-400 grid grid-cols-1 md:grid-cols-4 gap-4 rounded-lg my-4 p-4">
   
      <div className="flex flex-col items-center justify-center border-r border-gray-300 md:last:border-r-0 p-4">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faExpand} className="text-2xl" />
          <span className="font-semibold">Project Size</span>
        </div>
        <p className="text-center mt-2">20 Acres</p>
      </div>


      <div className="flex flex-col items-center justify-center border-r border-gray-300 md:last:border-r-0 p-4">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon
            icon={faBuilding}
            className="text-2xl"
          />
          <span className="font-semibold">Plot Size</span>
        </div>
        <p className="text-center mt-2">500 - 2000 sq. yds</p>
      </div>


      <div className="flex flex-col items-center justify-center border-r border-gray-300 md:last:border-r-0 p-4">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon
            icon={faHandshake}
            className="text-2xl"
          />
          <span className="font-semibold">Possession Status</span>
        </div>
        <p className="text-center mt-2">Ready-to-Move / Under Construction</p>
      </div>

      <div className="flex flex-col items-center justify-center p-4">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon
            icon={faCertificate}
            className="text-2xl"
          />
          <span className="font-semibold">RERA Certificate No</span>
        </div>
        <p className="text-center mt-2">xxxxxxxxxx</p>
      </div>
    </div>
  );
};

export default ProjectDetails;
