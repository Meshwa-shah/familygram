import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Cookies from "js-cookie";

const links = [
  { name: "Home", path: "/" },
  { name: "Letter", path: "letter" },
  { name: "Notes", path: "/notes" },
  { name: "Photos", path: "/images" },
  { name: "Videos", path: "/videos" },
  { name: "Memories", path: "/memories" },
  { name: "Chat", path: "/chats" },
  { name: "Moods", path:"/moods"}
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [notes, setnotes] = useState([]);
  const image = Cookies.get('image');

  return (
    <nav className="w-full  border-b border-[#eee4d8]  sticky top-0  z-10
    backdrop-blur-3xl
    ">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <NavLink
            to="/"
            className="font-serif text-2xl text-[#3d3d3d]"
          >
            <p className="text-[#1f2937]">Family<span className="text-[#ffcd03]">Gram</span></p>
          </NavLink>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 relative">
            {links.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `relative text-[15px] transition ${
                    isActive
                      ? "text-[#3d3d3d] font-medium"
                      : "text-gray-800"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    {isActive && (
                      <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
                        <span className="w-6 h-[2px] bg-[#E6B566] rounded-full" />
                        <span className="w-2 h-2 bg-[#E6B566] rounded-full mt-1" />
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Profile */}
           {image ? <> <div className="w-11 h-11  bg-amber-200  rounded-[50%] flex justify-center items-center">
            <div className="w-9 h-9 bg-white rounded-[50%] flex justify-center items-center">
              <img src={image} className="h-full w-full rounded-[50%]" />
            </div>
          </div></> : <></>}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#FBF6F1] border-t border-[#eee4d8]">
          <div className="flex flex-col px-6 py-4 gap-4">
            {links.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-[#3d3d3d] font-medium"
                    : "text-[#7a7a7a]"
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
