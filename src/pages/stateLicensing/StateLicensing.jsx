import LicencsBanner from "@/components/stateLicensingComponents/LicencsBanner";
import LicencsEmtyData from "@/components/stateLicensingComponents/LicencsEmtyData";
import LicencsWithData from "@/components/stateLicensingComponents/LicencsWithData";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { ScrollRestoration } from "react-router-dom";

const StateLicensing = () => {
            const axiosPublic = useAxiosPublic();

  const { data: stateListing } = useQuery({
    queryKey: ["stateListing"],
    queryFn: () => axiosPublic.get("/cms/state-licensing-page/page-content-section"),
  });
  const stateData = stateListing?.data?.data

  return (
    <div>
      <ScrollRestoration />
      <LicencsBanner />
      {stateData ? <LicencsWithData stateData={stateData} /> : <LicencsEmtyData />}
    </div>
  );
};

export default StateLicensing;
