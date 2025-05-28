import ResouresBanner from "@/components/resouresComponents/ResouresBanner";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Resources = () => {
  return (
    <div>
     <ScrollRestoration/>
     <ResouresBanner/>
    </div>
  );
};

export default Resources;
