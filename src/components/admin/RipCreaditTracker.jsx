import React, { useState } from "react";
import { Popover, Steps, Button } from "antd";
import StageOne from "../ripe_Creadit_Tracker/StageOne";
import StageTwo from "../ripe_Creadit_Tracker/StageTwo";
import StageThree from "../ripe_Creadit_Tracker/StageThree";
import StageFour from "../ripe_Creadit_Tracker/StageFour";

// Step labels
const stageLabels = [
  "Stage 1-Seedling",
  "Stage 2-Twig",
  "Stage 3-Growing Twig",
  "Stage 4-RipeTree",
];

// Step popover dots
const customDot = (dot, { status, index }) => (
  <Popover
    content={
      <span>
        Step {index + 1}: {stageLabels[index]} <br /> Status: {status}
      </span>
    }
  >
    {dot}
  </Popover>
);

const RipCreaditTracker = () => {
  const [current, setCurrent] = useState(0);

  const renderStageContent = () => {
    switch (current) {
      case 0:
        return <StageOne />;
      case 1:
        return <StageTwo />;
      case 2:
        return <StageThree />;
      case 3:
        return <StageFour />;
      default:
        return null;
    }
  };

  const next = () => {
    setCurrent((prev) => Math.min(prev + 1, stageLabels.length - 1));
  };

  const prev = () => {
    setCurrent((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="text-Secondary bg-[#F9FCF8] min-h-screen p-6 rounded-2xl">
      <div className="flex flex-col xl:flex-row lg:items-center justify-between lg:gap-4">
        <div className="w-full xl:w-1/2">
          <h1 className="text-[22px] lg:text-[32px] font-bold">
            RipeTwig - RipeCredit Tracker Stages
          </h1>
          <p className="text-lg font-bold">{stageLabels[current]}</p>
        </div>

        <div className="w-full xl:w-1/2 mt-6 xl:mt-0">
          <Steps
            current={current}
            progressDot={customDot}
            items={stageLabels.map((label) => ({
              title: label,
            }))}
          />
        </div>
      </div>

      <div className="mt-10">{renderStageContent()}</div>

      <div className="flex gap-4 mt-8">
        <Button
          onClick={prev}
          disabled={current === 0}
          className="border-Primary text-Primary w-[100px] !bg-transparent !border !border-solid !shadow-none"
        >
          Previous
        </Button>
        <Button
          onClick={next}
          disabled={current === stageLabels.length - 1}
          className="!bg-Secondary w-[100px] !border-none !text-white"
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default RipCreaditTracker;
