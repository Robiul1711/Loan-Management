import React, { forwardRef } from "react";
import clsx from "clsx";

const sizeMap = {
  title56: "text-2xl sm:text-[38px] md:text-[56px] font-medium text-Primary",
  title48:
    "text-[32px] md:text-[42px] lg:text-[80px] font-semibold text-Secondary",
  title44: "text-xl md:text-[24px] lg:text-[48px] font-semibold text-Secondary",
  title32:
    "text-[28px] md:text-[36px] lg:text-[56px] font-semibold text-Secondary",
  title30: "text-lg md:text-[22px] lg:text-[32px] font-semibold text-Primary",
  title24: "text-[18px] md:text-[24px] font-semibold text-Secondary",
  title18: "text-base sm:text-lg font-semibold text-Primary",
  title16: "text-base sm:text-[16px] font-Light text-[#7E7E7E]",
  title14: "text-sm sm:text-base font-normal",
  title12: "text-xs sm:text-sm font-normal",
};

const Title = forwardRef(
  ({ children, level, className = "", ...rest }, ref) => {
    return (
      <h2 ref={ref} className={clsx(sizeMap[level], className)} {...rest}>
        {children}
      </h2>
    );
  }
);

Title.displayName = "Title";
export default Title;
