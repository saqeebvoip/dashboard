import React, { useState, useEffect } from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  FaThLarge,
  FaUsers,
  FaUserCog,
  FaKey,
  FaBars,
  FaSearch,
  FaSun,
  FaUserCircle,
  FaChevronLeft,
  FaChevronRight,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";
import { MdQueuePlayNext, MdCall } from "react-icons/md";
import { MdContactPhone } from "react-icons/md";

import logo from "../../assets/logo.png";
import cxLogo from "../../assets/cx-logo.png";

const DashboardLayout = ({ toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <FaThLarge /> },

    {
      name: "Queue Management",
      path: "queue-management",
      icon: <MdQueuePlayNext />,
    },

    { name: "Team Dashboard", path: "team-dashboard", icon: <FaUsers /> },

    { name: "User Management", path: "user-management", icon: <FaUserCog /> },

    {
      name: "Contact Management",
      path: "contact-management",
      icon: <MdContactPhone />,
    },

    {
      name: "Team Management",
      isDropdown: true,
      icon: <FaUsers />,
      subItems: [
        { name: "Manage Teams", path: "manage-teams" },
        { name: "Team Performance", path: "team-performance" },
      ],
    },

    { name: "Call Management", path: "call-management", icon: <MdCall /> },

    { name: "License", path: "licence-management", icon: <FaKey /> },
  ];

  useEffect(() => {
    menuItems.forEach((item) => {
      if (item.isDropdown) {
        const match = item.subItems.find((sub) =>
          location.pathname.includes(sub.path),
        );

        if (match) {
          setActiveDropdown(item.name);
        }
      }
    });
  }, [location.pathname]);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <div className="flex min-h-screen bg-white dark:bg-[#111124] text-black dark:text-white">
      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 bg-[#211F3E] border-r border-[#3a3a5a] transition-all duration-300 ${
          isOpen ? "w-64 translate-x-0" : "-translate-x-full"
        } md:translate-x-0 ${isCollapsed ? "md:w-20" : "md:w-64"}`}
      >
        {/* LOGO */}
        <div className="p-6 flex items-center justify-between border-b border-[#3a3a5a]">
          <img
            src={logo}
            alt="Logo"
            className={`h-8 w-auto ${isCollapsed ? "hidden" : "block"}`}
          />

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:block text-gray-400 hover:text-white"
          >
            {isCollapsed ? <FaChevronRight /> : <FaChevronLeft />}
          </button>
        </div>

        {/* MENU */}
        <nav className="mt-4 space-y-1">
          {menuItems.map((item) => {
            /* ---------- CHECK IF CHILD ROUTE ACTIVE ---------- */

            const isParentActive =
              item.isDropdown &&
              item.subItems.some((sub) => location.pathname.includes(sub.path));

            return (
              <div key={item.name}>
                {/* DROPDOWN MENU */}
                {item.isDropdown ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className={`w-full flex items-center p-4 gap-4 transition-all ${
                        isParentActive ? "bg-[#2a2a4a]" : "hover:bg-[#2a2a4a]"
                      }`}
                    >
                      <span className="text-xl text-white">{item.icon}</span>

                      {!isCollapsed && (
                        <span
                          className={`flex-1 text-left whitespace-nowrap text-md ${
                            isParentActive ? "text-[#A1D442]" : "text-gray-100"
                          }`}
                        >
                          {item.name}
                        </span>
                      )}

                      {!isCollapsed && (
                        <FaChevronDown
                          size={12}
                          className={`text-white transition-transform ${
                            activeDropdown === item.name ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </button>

                    {/* SUB MENU */}
                    {activeDropdown === item.name && !isCollapsed && (
                      <div className="bg-[#1a1930] py-1">
                        {item.subItems.map((sub) => (
                          <NavLink
                            key={sub.name}
                            to={sub.path}
                            className={({ isActive }) =>
                              `block py-2 pl-16 text-sm ${
                                isActive
                                  ? "text-[#A1D442]"
                                  : "text-gray-400 hover:text-[#A1D442]"
                              }`
                            }
                          >
                            {sub.name}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  /* NORMAL MENU */
                  /* NORMAL MENU */
                  <NavLink
                    to={item.path}
                    end={item.path === "/dashboard"}
                    className={
                      ({ isActive }) =>
                        `flex items-center p-4 gap-4 transition-all border-l-4 ${
                          isActive
                            ? "border-[#A1D442] bg-[#2a2a4a]" // Keep only background/border change
                            : "border-transparent hover:bg-[#2a2a4a]"
                        } text-white` // Always white
                    }
                  >
                    <span className="text-xl text-white">{item.icon}</span>
                    {!isCollapsed && (
                      <span className="whitespace-nowrap text-lg text-white">
                        {item.name}
                      </span>
                    )}
                  </NavLink>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          isCollapsed ? "md:ml-20" : "md:ml-64"
        }`}
      >
        {/* HEADER */}
        <header className="sticky top-0 z-40 h-20 border-b border-gray-200 dark:border-[#3a3a5a] flex items-center justify-between px-8 bg-white dark:bg-[#211F3E]">
          <div className="flex items-center gap-6">
            <button
              className="md:hidden p-2 text-2xl text-black dark:text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              <FaBars />
            </button>
            <img
              src={cxLogo}
              alt="3CX"
              className="h-8 w-auto hidden md:block"
            />
            <span className="text-md tracking-widest hidden md:block font-medium text-black dark:text-white">
              CUSTOMIZED DASHBOARD
            </span>
          </div>

          <div className="flex items-center gap-6 text-gray-400 dark:text-gray-400">
            <div className="hidden md:flex items-center bg-white dark:bg-[#111124] rounded-full px-6 py-2 border border-gray-300 dark:border-[#3a3a5a] w-72">
              <FaSearch
                size={18}
                className="mr-3 text-gray-400 dark:text-gray-400"
              />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent focus:outline-none text-md w-full text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
            </div>
            <span className="text-md font-medium hidden md:block text-black dark:text-white">
              VOIP Admin
            </span>
            <FaUserCircle size={32} className="text-black dark:text-white" />
            <FaSun
              className="cursor-pointer text-black dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300 text-xl transition-colors"
              onClick={toggleTheme}
            />
            <FaSignOutAlt
              className="cursor-pointer text-black dark:text-white hover:text-red-500 dark:hover:text-red-400 text-xl transition-colors"
              onClick={() => navigate("/login")}
            />
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="p-6 md:p-8 bg-[#F4F6FA] dark:bg-[#111124] min-h-[calc(100vh-80px)]">
          <div className="bg-white dark:bg-[#1B1A33] rounded-xl shadow-md p-6 md:p-8 min-h-[400px]">
            <Outlet />
          </div>
        </main>
      </div>

      {/* MOBILE OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default DashboardLayout;
