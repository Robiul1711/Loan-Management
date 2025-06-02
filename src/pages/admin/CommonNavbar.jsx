import {
  AvatarIcon,
  NotificationIcon,
} from "@/components/common/adminIcon/CustomIcon";
import React, { use } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link, useLocation } from "react-router-dom";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button"; // Assuming you're using shadcn/ui
import { MdArrowForwardIos } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa6";
const CommonNavbar = ({ open, setOpen }) => {
  const { pathname } = useLocation();
  return (
    <div className="flex items-center gap-5 justify-between w-full py-3 md:py-6 px-0 sm:px-6 sm:bg-[#F9FCF8] rounded-2xl">
      <div className="flex items-center gap-4">
        <span
          onClick={() => setOpen(!open)}
          className="xlg:hidden block cursor-pointer"
        >
          <GiHamburgerMenu color="black" size={26} />
        </span>
        <div className="flex items-center gap-4">
          <span className="text-[#1F3C37] text-[18px] md:text-[24px] font-semibold">
            {pathname === "/dashboard"
              ? "Dashboard"
              : (pathname === "/dashboard/ripeCredit-Tracker" &&
                  "RipeCredit Tracker") ||
                (pathname === "/dashboard/history" && "History") ||
                (pathname === "/dashboard/loan-details" && "Loan Details") ||
                (pathname === "/dashboard/loan-management-tools" &&
                  "Loan Management Tools") ||
                (pathname === "/dashboard/support" && "Support") ||
                (pathname === "/dashboard/how-ripecredit-works" &&
                  "How RipeCredit Works") ||
                (pathname === "/dashboard/setting" && "Settings")}
          </span>
          {pathname === "/dashboard/request-a-loan" && (
            <>
              <Link
                to="/dashboard"
                className="text-[#1F3C37] text-[18px] md:text-[24px] font-semibold hover:underline"
              >
                Dashboard
              </Link>
              <MdArrowForwardIos className="text-[#1F3C37]" />
            </>
          )}
          {pathname === "/dashboard/request-a-loan" && (
            <p className="hidden lg:block text-[#1F3C37] text-[24px] font-semibold">
              Request a new loan
            </p>
          )}
        </div>
      </div>

      <div className="flex items-start md:gap-4 gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Link
              to={`#`}
              className="w-[40px] h-[40px] aspect-square rounded-full bg-[#3F6534] flex justify-center items-center text-center"
            >
              <span>
                <NotificationIcon />
              </span>
            </Link>
          </PopoverTrigger>
          <PopoverContent className="w-sm lg:w-xl mt-2 mr-4 md:mr-0 rounded-lg shadow-lg space-y-3">
            <div className="flex border p-3 rounded-2xl shadow-sm gap-4 mx-2">
              <div className="w-8 h-8 md:w-12 md:h-10 rounded-full bg-[#BD9700] flex justify-center items-center">
                <AvatarIcon />
              </div>
              <div className="flex flex-col">
                <p className="font-semibold ">
                  Your Family loan’s{" "}
                  <span className="text-Secondary">2nd milestone</span> is near
                  by. Paid{" "}
                  <span className="text-Secondary">date June 12, 2025</span>
                </p>
                <p className="text-sm text-gray-500">Wednesday at 9:42 AM</p>
              </div>
            </div>
            <div className="flex border p-3 rounded-2xl shadow-sm gap-4 mx-2">
              <div className="w-8 h-8 md:w-12 md:h-10 rounded-full bg-[#1FB4FF] flex justify-center items-center">
                <AvatarIcon />
              </div>
              <div className="flex flex-col">
                <p className="font-semibold ">
                  Your Family loan’s{" "}
                  <span className="text-Secondary">2nd milestone</span> is near
                  by. Paid{" "}
                  <span className="text-Secondary">date June 12, 2025</span>
                </p>
                <p className="text-sm text-gray-500">Wednesday at 9:42 AM</p>
              </div>
            </div>
            <div className="flex border p-3 rounded-2xl shadow-sm gap-4 mx-2">
              <div className="w-8 h-8 md:w-12 md:h-10 rounded-full bg-[#BD9700] flex justify-center items-center">
                <AvatarIcon />
              </div>
              <div className="flex flex-col">
                <p className="font-semibold ">
                  Your Family loan’s{" "}
                  <span className="text-Secondary">2nd milestone</span> is near
                  by. Paid{" "}
                  <span className="text-Secondary">date June 12, 2025</span>
                </p>
                <p className="text-sm text-gray-500">Wednesday at 9:42 AM</p>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Popover>
          <PopoverTrigger asChild>
            <div className="flex items-center gap-3 cursor-pointer sm:-mt-1">
              <div className="w-[40px] h-[40px] aspect-square rounded-full bg-[#3F6534] flex justify-center items-center text-center">
                <span>
                  <AvatarIcon />
                </span>
              </div>
              <div className="sm:flex flex-col  hidden">
                <p className="text-[#3F6534] text-lg font-semibold">
                  Andrew Sebastian
                </p>
                <p className="text-sm text-[#81868A] font-normal">Active</p>
              </div>
              <span>
                <FaAngleDown className="text-[#3F6534] text-xl ml-2" />
              </span>
            </div>
          </PopoverTrigger>
          <PopoverContent className="mt-2 mr-4 md:mr-0">
            <div className="flex flex-col gap-3 p-4">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#3F6534] flex justify-center items-center">
                  <AvatarIcon />
                </div>
                <div>
                  <p className="font-semibold text-[#3F6534]">
                    Andrew Sebastian
                  </p>
                  <p className="text-sm text-gray-500">andrew@example.com</p>
                </div>
              </div>
              <div className="  my-2"></div>
              <div className="w-full py-2 px-4 rounded-xl text-center border-[1px] text-red-500 hover:text-red-600 hover:bg-red-50">
                Logout
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default CommonNavbar;
