"use client";

import React from "react";
import { Avatar, Dropdown } from "antd";
import type { MenuProps } from "antd";

interface NavBarProps {
  page: string;
  handleLogout: () => void;
}

const NavBar = ({ page, handleLogout }: NavBarProps) => {
  const employeeData = {
    profileImage: "/chemist.jfif",
  };

  const menuItems: MenuProps["items"] = [
    {
      key: "profile",
      label: <span>Profile</span>,
    },
    {
      key: "logout",
      label: <span onClick={handleLogout}>Logout</span>,
    },
  ];

  return (
    <div className="flex items-center justify-between w-full px-4 py-2 bg-blue-600 text-white">
      <p className="text-xl font-semibold">{page}</p>

      <div className="flex items-center gap-4">
        {/* Example notification badge */}
        <div className="relative">
          <button className="w-8 h-8 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-sm font-bold">
            N
          </button>
          {/* Could add badge count with absolute positioning */}
        </div>

        <Dropdown
          menu={{ items: menuItems }}
          placement="bottomRight"
          trigger={["click"]}
        >
          <Avatar
            src={employeeData.profileImage}
            size={40}
            className="cursor-pointer border border-gray-300 rounded-full"
          />
        </Dropdown>
      </div>
    </div>
  );
};

export default NavBar;
