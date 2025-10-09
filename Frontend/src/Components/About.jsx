import React from "react";
import UniqueCard from "./UniqueCard";

const About = () => {
  return (
    <div className="border border-gray-400 rounded-lg p-5">
      <h1 className="font-bold text-2xl my-4 border border-white border-b-gray-400 flex justify-between">About RPS Sargam <span className="text-gray-500 px-5"> ^ </span> </h1>
      <p>
        {" "}
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Qui, vitae,
        maxime perspiciatis nobis at fuga est commodi aut sapiente quia debitis
        repellendus dolorum magni consectetur cupiditate iusto libero
        consequuntur voluptate dignissimos laboriosam temporibus neque,
        veritatis eaque? Placeat repellendus, quos incidunt enim, blanditiis
        sequi provident quis, vel minus et aperiam unde. Facilis totam modi
        eligendi, soluta atque id eveniet dolores eos ab hic dolorum illo magni
        voluptate quos autem ad. Quo odit velit quia voluptates incidunt dolor?{" "}
      </p>

      <h1 className="font-semibold text-xl my-4">What make it unique?</h1>

      <div className=" flex flex-wrap justify-center gap-4 grid grid-cols-1 md:grid-cols-4 ">
        <UniqueCard title="Secure & Hassle- Free Living" />
        <UniqueCard title="Reliable Utilities All Year" />
        <UniqueCard title="Green & Accessible Space" />
        <UniqueCard title="Sustainable & Long-Lasting" />
      </div>
    </div>
  );
};

export default About;
