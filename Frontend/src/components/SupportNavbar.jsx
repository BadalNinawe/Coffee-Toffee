import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaUser,
  FaHeart,
  FaTrophy,
  FaCreditCard,
  FaMoneyBillWave,
  FaEnvelope,
  FaBell,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { MdAnalytics } from "react-icons/md";

const menuItems = [
  {
    name: "MyConnector",
    icon: <FaUser />,
    route: "/supporter/myconnector",
  },
  {
    name: "Profile",
    icon: <FaUser />,
    route: "/supporter/profile",
  },
  {
    name: "Supporter Showcase",
    icon: <FaHeart />,
    route: "/supporter/showcase",
  },
  {
    name: "Top Supporters",
    icon: <FaTrophy />,
    route: "/supporter/top-supporters",
  },
  {
    name: "Payments",
    icon: <FaCreditCard />,
    route: "/supporter/payments",
  },
  {
    name: "Transactions",
    icon: <FaMoneyBillWave />,
    route: "/supporter/transactions",
  },
  {
    name: "Messages",
    icon: <FaEnvelope />,
    route: "/supporter/messages",
    badge: 5,
  },
  {
    name: "Notifications",
    icon: <FaBell />,
    route: "/supporter/notifications",
    badge: 12,
  },
  {
    name: "Analytics",
    icon: <MdAnalytics />,
    route: "/supporter/analytics",
  },
];

function SupporterNavbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">💜</span>
            </div>

            <h1 className="font-bold text-lg text-gray-800">
              Support
            </h1>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="text-xl text-gray-700"
          >
            {mobileMenu ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {mobileMenu && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static
          top-0 left-0
          h-screen
          w-72
          bg-white
          border-r
          border-gray-200
          z-50
          transform
          transition-transform
          duration-300
          ${
            mobileMenu
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Logo */}
        <div className="p-5 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
              <span className="text-white text-xl">💜</span>
            </div>

            <div>
              <h2 className="font-bold text-lg text-gray-800">
                Support
              </h2>
              <p className="text-xs text-gray-500">
                Community Dashboard
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-3 overflow-y-auto h-[calc(100vh-90px)]">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.route}
              onClick={() => setMobileMenu(false)}
              className={({ isActive }) =>
                `
                  flex
                  items-center
                  gap-3
                  px-4
                  py-3
                  rounded-xl
                  mb-2
                  text-sm
                  font-medium
                  transition-all
                  ${
                    isActive
                      ? "bg-purple-50 text-purple-600 shadow-sm"
                      : "text-gray-600 hover:bg-gray-50"
                  }
                `
              }
            >
              <span className="text-lg">{item.icon}</span>

              <span className="flex-1">{item.name}</span>

              {item.badge && (
                <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full min-w-[24px] text-center">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default SupporterNavbar;