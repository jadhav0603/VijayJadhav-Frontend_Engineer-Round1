import React from "react";
import gallary1 from "../assets/gallary1.png";
import video from "../assets/video-2.mp4";
import gallary3 from "../assets/gallary3.png";

const Gallary = () => {
  return (
    <div className="">
      <div className="grid grid-cols-2 md:grid-cols-[58.3vw_34vw] gap-2">
        <img className="col-span-2 md:col-span-1 md:row-span-2 md:w-[100%] md:h-[100%] rounded-lg" src={gallary1} alt="image1" />
        <video
          src={video}
          controls
          autoPlay
          loop
          muted
          className="rounded-lg md:h-100 border bg-gray-500 "
          alt="video"
        />
        <img className="rounded-lg" src={gallary3} alt="image3" />
      </div>

   

    </div>
  );
};

export default Gallary;
