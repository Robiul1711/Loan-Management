import {
  DashboardIcon,
  HistoryIcon,
  LoanIcon,
  SettingIcon,
  SupportIcon,
  TrakerIcon,
  WorksIcon,
} from "@/components/common/adminIcon/CustomIcon";
import CommonNavbar from "@/pages/admin/CommonNavbar";
import SideBar from "@/pages/admin/SideBar";

import React, { useEffect, useState } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";

const AdminLayout = () => {
  const [Open, setOpen] = useState(false);

  const sideBar = [
    {
      id: 1,
      icon: <DashboardIcon />,
      text: "Dashboard",
      path: "/dashboard",
      extra_path: "/dashboard/request-a-loan",
      sublink: false,
    },
    {
      id: 2,
      icon: <TrakerIcon />,
      text: "RipeCredit Tracker",
      path: "/dashboard/ripeCredit-Tracker",
      sublink: false,
    },
    {
      id: 3,
      icon: <HistoryIcon />,
      text: "History",
      path: "/dashboard/history",
      sublink: false,
      extra_path: "/dashboard/loan-details",
    },
    {
      id: 4,
      icon: <LoanIcon />,
      text: "Loan Management Tools",
      path: "/dashboard/loan-management-tools",
      sublink: false,
    },
    {
      id: 5,
      icon: <SupportIcon />,
      text: "Support",
      path: "/dashboard/support",
      sublink: false,
    },
    {
      id: 5,
      icon: <WorksIcon />,
      text: "How RipeCredit Works",
      path: "/dashboard/how-ripecredit-works",
      sublink: false,
    },
    {
      id: 6,
      icon: <SettingIcon />,
      text: "Setting",
      sublink: false,
      path: "/dashboard/setting",
    },

    // {
    //   id:6,
    //   icon:<CgProfile />,
    //   text:"Admin Management",
    //   path:"/dashboard/admin-list",
    //   sublink:[
    //     {
    //       id:1,
    //       text:"Admin List",
    //       path:"/dashboard/admin-list",
    //     },
    //     {
    //       id:1,
    //       text:"Add New Admin",
    //       path:"/dashboard/asdasd"
    //     },
    //   ]
    // },
  ];
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location]);
  return (
    <>
      <ScrollRestoration />
      <div className="flex  h-screen min-h-screen w-full">
        <SideBar open={Open} setOpen={setOpen} sidebar={sideBar} />
        <div className="flex-1 bg-dark text-white flex flex-col overflow-auto custom-scrollbar">
          <div className=" flex flex-col lg:gap-10 gap-5 lg:py-6 py-3 lg:px-[30px] px-2.5 sm:px-5">
            <CommonNavbar open={Open} setOpen={setOpen} />
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLayout;
