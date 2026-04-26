import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";
import { FaCaretDown } from "react-icons/fa6";
import { HiMenuAlt3 } from "react-icons/hi";
import { useState } from "react";
import ResponsiveMenu from "./ResponsiveMenu.jsx";

const DropdownLinks = [
  {
    name: "Our Services",
    link: "/#services",
  },
  {
    name: "Top Brands",
    link: "/#brands",
  },
  {
    name: "Location",
    link: "/#location",
  },
];

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };
  return (
    <>
      <div className="fixed top-0 right-0 w-full bg-white text-black shadow-md z-[99999]">
        {/* Top Offer Bar */}
        <div className="bg-linear-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-4 py-2">
            <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-1">
              <p className="text-sm sm:text-base">20% off on next booking</p>
              <p className="text-sm sm:text-base">Mobile No. +911234567895</p>
            </div>
          </div>
        </div>

        {/* Navbar */}
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div>
              <Link to="/">
                <img src={logo} alt="logo" className="w-20 sm:w-28" />
              </Link>
            </div>
            {/* Navlinks section */}
            <div>
              <ul className="flex items-center gap-5 list-none">
                <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[var(--color-primary)] no-underline"
                        : "text-gray-500 no-underline hover:text-[var(--color-primary)]"
                    }
                  >
                    Home
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/blogs"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[var(--color-primary)] no-underline"
                        : "text-gray-500 no-underline hover:text-[var(--color-primary)]"
                    }
                  >
                    Blogs
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/places"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[var(--color-primary)] no-underline"
                        : "text-gray-500 no-underline hover:text-[var(--color-primary)]"
                    }
                  >
                    Best Places
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/about"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[var(--color-primary)] no-underline"
                        : "text-gray-500 no-underline hover:text-[var(--color-primary)]"
                    }
                  >
                    About
                  </NavLink>
                </li>

                {/* ✅ Dropdown */}
                <li className="relative group cursor-pointer">
                  {/* Button */}
                  <div className="flex items-center gap-1 text-gray-500 hover:text-[var(--color-primary)]">
                    <span>Quick Links</span>
                    <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
                  </div>

                  {/* Dropdown */}
                  <div className="absolute left-0 top-full  hidden group-hover:block z-50 w-[180px] bg-white text-black shadow-md rounded-md">
                    <ul className="py-2">
                      {DropdownLinks.map((data) => (
                        <li key={data.name}>
                          <a
                            href={data.link}
                            className="block px-4 py-2 hover:bg-[var(--color-primary)] hover:text-white transition-all duration-200"
                          >
                            {data.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
            {/* Book Now button  */}
            <div className="flex items-center gap-4">
              <button className="bg-linear-to-r from var[(--color-primary) to-secondary bg-gray-500 hover:bg-bg-linear-to-r hover:from-secondary hover:bg-var[(--color-primary)] transition-all duration-600 text-white px-3 py-1 rounded-full">
                Book Now
              </button>
              {/* mobile hamburger menu  */}

              <div className="md:hidden block">
                {showMenu ? (
                  <HiMenuAlt3
                    onClick={toggleMenu}
                    className="cursor-pointer transition-all
                   "
                    size={30}
                  />
                ) : (
                  <HiMenuAlt3
                    onClick={toggleMenu}
                    className="cursor-pointer transition-all "
                    size={30}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
        <ResponsiveMenu setShowMenu={setShowMenu} showMenu={showMenu} />
      </div>
    </>
  );
};

export default Navbar;
