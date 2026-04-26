import React from "react";
import FooterLogo from "../../assets/logo.png";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

import NatureVid from "../../assets/videos/footer.mp4";
import { Link } from "react-router-dom";

const FooterLinks = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "About",
    link: "/about",
  },
  {
    title: "Best Places",
    link: "/best-places",
  },
  {
    title: "Blogs",
    link: "/blogs",
  },
];

const Footer = () => {
  return (
    <div className="py-10 relative overflow-hidden">
      <video
        autoPlay
        loop
        muted
        className="absolute right-0 top-0 h-full overflow-hidden w-full object-cover z-[-1]"
      >
        <source src={NatureVid} />
      </video>

      <div className="container">
        <div className="grid md:grid-cols-3 py-5 bg-white/80 backdrop-blur-sm rounded-t-xl">
          
          <div className="py-8 px-4">
            <h1 className="flex items-center gap-3 text-xl sm:text-3xl font-bold text-justify sm:text-left">
              <img src={FooterLogo} alt="" className="max-h-[60px]" />
            </h1>

            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sed,
              facilis. Praesentium, itaque! Placeat debitis itaque ex. Quasi,
              obcaecati! Temporibus omnis ipsum dolore delectus non fugiat vitae
              sed repellendus dignissimos officiis.
            </p>

            <br />

            <div className="flex items-center gap-3 mt-3">
              <FaLocationArrow />
              <p>Noida,Uttar Pradesh</p>
            </div>

            <div className="flex items-center gap-3 mt-3">
              <FaMobileAlt />
              <p>+123 456 789</p>
            </div>

            {/* Social media */}
            <div className="flex items-center gap-3 mt-6">
              <a href="#">
                <FaInstagram className="text-3xl" />
              </a>
              <a href="#">
                <FaFacebook className="text-3xl" />
              </a>
              <a href="#">
                <FaLinkedin className="text-3xl" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 col-span-2 md:pl-10">

            {/* Column 1 */}
            <div className="py-8 px-4">
              <h1 className="text-xl font-bold mb-3">Important Links</h1>
              <ul>
                {FooterLinks.map(({ title, link }, index) => (
                  <li
                    key={index}
                    className="cursor-pointer hover:translate-x-1 duration-300 hover:!text-primary space-x-1 text-gray-700"
                  >
                    <Link
                      to={link}
                      onClick={() => window.scrollTo(0, 0)}
                    >
                      <span>&#11162;</span>
                      <span>{title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 */}
            <div className="py-8 px-4">
              <h1 className="text-xl font-bold mb-3">Important Links</h1>
              <ul>
                {FooterLinks.map(({ title, link }, index) => (
                  <li
                    key={index}
                    className="cursor-pointer hover:translate-x-1 duration-300 hover:!text-primary space-x-1 text-gray-700"
                  >
                    <Link
                      to={link}
                      onClick={() => window.scrollTo(0, 0)}
                    >
                      <span>&#11162;</span>
                      <span>{title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 */}
            <div className="py-8 px-4">
              <h1 className="text-xl font-bold mb-3">Important Links</h1>
              <ul>
                {FooterLinks.map(({ title, link }, index) => (
                  <li
                    key={index}
                    className="cursor-pointer hover:translate-x-1 duration-300 hover:!text-primary space-x-1 text-gray-700"
                  >
                    <Link
                      to={link}
                      onClick={() => window.scrollTo(0, 0)}
                    >
                      <span>&#11162;</span>
                      <span>{title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Footer Bottom */}
        <div className="text-center py-5 border-t-2 border-gray-300/50 bg-primary text-white">
          @copyright 2026 all rights reserved || Made with 🧡 by Utkarsh-Nayak
        </div>
      </div>
    </div>
  );
};

export default Footer;