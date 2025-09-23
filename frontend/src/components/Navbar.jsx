import { NavLink } from "react-router-dom";
import { Shield, Zap, Heart, RefreshCcw, Grid } from "lucide-react";

export default function Navbar() {
  const navItems = [
    { name: "FAQ", icon: <Heart size={22} />, to: "/faq" },
    { name: "Speed Up", icon: <Zap size={22} />, to: "/speed-up" },
    { name: "Protect", icon: <Shield size={22} />, to: "/protect" },
    {
      name: "Software Updater",
      icon: <RefreshCcw size={22} />,
      to: "/software-updater",
    },
    { name: "Action Center", icon: <Grid size={22} />, to: "/action-center" },
  ];

  return (
    <div className="w-48 bg-[#23283a] flex flex-col py-8 space-y-6 justify-center">
      {navItems.map((item, idx) => (
        <NavLink
          key={idx}
          to={item.to}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-r-full transition-colors 
            ${
              isActive
                ? "bg-[#1a1f2c] text-blue-400"
                : "text-gray-300 hover:bg-[#2b3146] hover:text-white"
            }`
          }
        >
          {item.icon}
          <span>{item.name}</span>
        </NavLink>
      ))}
    </div>
  );
}
