import React from "react";
import brand from "../assets/brand.png";
import { FaLocationDot, FaWhatsapp } from "react-icons/fa6";
import { MdWifiCalling3 } from "react-icons/md";
import { IoIosMail } from "react-icons/io";
import { RiFacebookCircleLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa";
import { TbBrandYoutube } from "react-icons/tb";

const Footer = () => {
  const socialLinks = [
    {
      icon: RiFacebookCircleLine,
      url: "https://www.instagram.com/u__mekeover?igsh=aWpob2Z2YzZobG93",
    },
    {
      icon: FaInstagram,
      url: "https://www.instagram.com/u__mekeover?igsh=aWpob2Z2YzZobG93",
    },
    {
      icon: FaWhatsapp,
      url: "https://wa.me/918318259372",
    },
    {
      icon: TbBrandYoutube,
      url: "https://www.youtube.com/@gunjaprajapa",
    },
  ];

  return (
    <footer className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 text-white">
      {/* Main Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo Section */}
        <div>
          <img src={brand} loading="lazy" className="w-50 h-40" />

          <p className="text-pink-100 text-sm leading-relaxed">
            Professional Bridal & Party Makeup Services. Making your special
            moments unforgettable.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 border-b border-white/30 pb-2">
            Quick Links
          </h3>
          <ul className="space-y-2 text-pink-100">
            {["Home", "About", "Services", "Gallery", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="group flex items-center gap-2 hover:text-white transition duration-300"
                >
                  <span className="transform transition duration-300 group-hover:translate-x-2">
                    →
                  </span>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4 border-b border-white/30 pb-2">
            Services
          </h3>
          <ul className="space-y-2 text-pink-100">
            {[
              "Bridal Makeup",
              "Party Makeup",
              "HD Makeup",
              "Airbrush Makeup",
              "Hair Styling",
            ].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="group flex items-center gap-2 hover:text-white transition duration-300"
                >
                  <span className="transform transition duration-300 group-hover:translate-x-2">
                    →
                  </span>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4 border-b border-white/30 pb-2">
            Contact Us
          </h3>
          <div className="space-y-3 text-pink-100 text-sm">
            <a
              href="#"
              className="flex items-center gap-3 hover:text-white transition duration-300"
            >
              <FaLocationDot className="text-lg" />
              <span>Jaunpur, India</span>
            </a>

            <a
              href="tel:+91 83182 59372"
              className="flex items-center gap-3 hover:text-white transition duration-300"
            >
              <MdWifiCalling3 className="text-lg" />
              <span>+91 83182 59372</span>
            </a>

            <a
              href="mailto:info@umakeover.com"
              className="flex items-center gap-3 hover:text-white transition duration-300"
            >
              <IoIosMail className="text-lg" />
              <span>info@umakeover.com</span>
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4">
            <div className="flex space-x-4 mt-4">
              {socialLinks.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/20 p-2 rounded-full 
                   hover:bg-white hover:text-pink-600 
                   transition duration-300
                   hover:scale-110 transform"
                  >
                    <Icon size={22} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-black/20 text-center py-4 text-sm text-pink-100">
        © {new Date().getFullYear()} uMakeover. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
