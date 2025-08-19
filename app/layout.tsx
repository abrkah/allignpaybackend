"use client";

import React, { useState, useEffect } from "react";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons"; // or react-icons
import Link from "next/link";
import NavBar from "@/components/navBAR/topNavbar";

const menuItems = [
  { label: "Dashboard", key: "/", icon: <DashboardOutlined /> },
  { label: "OKR Planning", key: "/okr-planning", icon: <ReadOutlined /> },
  {
    label: "Weekly Priorities",
    key: "/weekly-priority",
    icon: <FileTextOutlined />,
  },
  { label: "Employee Info", key: "/employee-info", icon: <UserOutlined /> },
  { label: "Payroll", key: "/payroll", icon: <DollarOutlined /> },
  { label: "My Payroll", key: "/my-payroll", icon: <SolutionOutlined /> },
  { label: "Reports", key: "/reports", icon: <FileTextOutlined /> },
  { label: "Settings", key: "/settings", icon: <SettingOutlined /> },
];

// Icons imports
import {
  DashboardOutlined,
  ReadOutlined,
  FileTextOutlined,
  UserOutlined,
  DollarOutlined,
  SolutionOutlined,
  SettingOutlined,
} from "@ant-design/icons";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Handle screen resizing to toggle mobile/desktop mode
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setMobileOpen(false); // close mobile sidebar on desktop
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    if (isMobile) setMobileOpen(!mobileOpen);
    else setCollapsed(!collapsed);
  };

  const handleLogout = () => {
    localStorage.removeItem("login");
    localStorage.removeItem("token");
    window.location.replace("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-blue-600 text-white
          transition-transform duration-300 ease-in-out
          ${
            isMobile ? (mobileOpen ? "translate-x-0" : "-translate-x-full") : ""
          }
          ${!isMobile && (collapsed ? "w-20" : "w-60")}
          z-30
          flex flex-col
          shadow-lg
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-center h-16 border-b border-blue-500">
          <img
            src="/logo1.jpg"
            alt="Logo"
            className={`${
              collapsed ? "w-8" : "w-20"
            } transition-all duration-300`}
          />
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-auto">
          <ul className="mt-4">
            {menuItems.map(({ label, key, icon }) => (
              <li key={key}>
                <Link
                  href={key}
                  onClick={() => isMobile && setMobileOpen(false)} // close mobile sidebar on click
                  className={`
                    flex items-center gap-3 px-4 py-3
                    hover:bg-blue-500
                    transition-colors
                    ${collapsed ? "justify-center" : ""}
                    text-sm
                    `}
                >
                  <span className="text-lg">{icon}</span>
                  {!collapsed && <span>{label}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Overlay for mobile when sidebar open */}
      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main content area */}
      <div
        className={`
          flex flex-col flex-1 min-h-screen
          transition-margin duration-300
          ${isMobile ? "" : collapsed ? "ml-20" : "ml-60"}
        `}
      >
        {/* Header */}
        <header className="flex items-center justify-between bg-white h-16 shadow px-4 fixed top-0 left-0 right-0 z-10">
          <button
            onClick={toggleSidebar}
            className="text-blue-600 text-2xl focus:outline-none md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <CloseOutlined /> : <MenuOutlined />}
          </button>
          {/* Pass page and logout handler to NavBar */}
          <NavBar page="Dashboard" handleLogout={handleLogout} />
        </header>

        {/* Page Content */}
        <main className="pt-16 p-6 bg-gray-50 min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
