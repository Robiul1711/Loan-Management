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

const CommonNavbar = ({ open, setOpen }) => {
  const {pathname} = useLocation();
  return (
    <div className="flex items-center gap-5 justify-between w-full">
      <div className="flex items-center gap-4">
        <span
          onClick={() => setOpen(!open)}
          className="xlg:hidden block cursor-pointer"
        >
          <GiHamburgerMenu color="black" size={26} />
        </span>
<div className="flex items-center gap-4">
        <Link to={`/dashboard`} className="text-[#1F3C37] text-[24px] font-semibold">Dashboard</Link>
        {pathname === "/dashboard/request-a-loan" && <MdArrowForwardIos className="text-[#1F3C37]"/>}
     {pathname === "/dashboard/request-a-loan" && <p className="text-[#1F3C37] text-[24px] font-semibold">Request a new loan</p>}
        

</div>
      </div>

      <div className="flex items-start md:gap-4 gap-2">
        <Link
          to={`#`}
          className="w-[40px] h-[40px] aspect-square rounded-full bg-[#3F6534] flex justify-center items-center text-center"
        >
          <span>
            <NotificationIcon />
          </span>
        </Link>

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
            </div>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-4 rounded-lg shadow-lg">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#3F6534] flex justify-center items-center">
                  <AvatarIcon />
                </div>
                <div>
                  <p className="font-semibold text-[#3F6534]">Andrew Sebastian</p>
                  <p className="text-sm text-gray-500">andrew@example.com</p>
                </div>
              </div>
              <div className="  my-2"></div>
              <div
                
                className="w-full py-2 px-4 rounded-xl text-center border-[1px] text-red-500 hover:text-red-600 hover:bg-red-50"
              >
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