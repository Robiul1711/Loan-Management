import React from "react";
import sun from "../../assets/images/sun.png";
import Title from "../common/Title";
const Simple = () => {
  return (
    <div
      style={{ backgroundImage: `url(${sun})` }}
      className="h-[188vh] w-full relative "
    >
      <div className="flex flex-col absolute w-full top-[7%]  items-center justify-center gap-4 z-10">
        <p className="text-Primary px-5 py-2.5 rounded-full border flex items-start">
          Our Services
        </p>
        <Title level="title56" className=" w-full text-center">
          Simple, Clear, Supportive
        </Title>
      </div>
    </div>
  );
};

export default Simple;
