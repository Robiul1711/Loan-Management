import LicencsBanner from "@/components/stateLicensingComponents/LicencsBanner";
import LicencsEmtyData from "@/components/stateLicensingComponents/LicencsEmtyData";
import LicencsWithData from "@/components/stateLicensingComponents/LicencsWithData";
import React, { useState } from "react";
import { ScrollRestoration } from "react-router-dom";

const StateLicensing = () => {
  const [data] = useState(1);
  return (
    <div>
      <ScrollRestoration />
      <LicencsBanner />
      {data ? <LicencsWithData /> : <LicencsEmtyData />}
    </div>
  );
};

export default StateLicensing;
