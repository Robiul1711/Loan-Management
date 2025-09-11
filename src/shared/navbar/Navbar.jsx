import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/images/mainicon.png";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import UserDropdown from "./UserDropdown";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Resources", href: "/resources" },
  { name: "State Licensing", href: "/licensing" },
  { name: "Contact Us", href: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  const { token } = useAuth();
  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);
  const closeMobileMenu = () => setMobileOpen(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeMobileMenu();
      }
    };

    if (mobileOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileOpen]);

  return (
    <header className="section-padding-x py-3 z-50 sticky bg-white/80 backdrop-blur-sm top-0 shadow-md">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link to="/" onClick={closeMobileMenu} className="text-center">
          <img
            src={logo}
            alt="Company Logo"
            className="w-auto h-12 lg:h-18 ml-3"
          />
          <p className="hidden lg:block text-[10px] font-medium text-[#823D06] mt-1">
            We Understand
          </p>
        </Link>

        <div className="flex items-center gap-[150px]">
          {/* Desktop Navigation */}
          {location.pathname !== "/step-form" && (
            <nav className="hidden lg:block">
              <ul className="flex space-x-12  font-medium">
                {navLinks.map((link, index) => {
                  const isActive = location.pathname === link.href;
                  return (
                    <li key={index} className="group relative">
                      <Link
                        to={link.href}
                        onClick={closeMobileMenu}
                        className={`transition duration-300 ${
                          isActive
                            ? "text-[#823D06] font-bold"
                            : "text-Light group-hover:text-[#823D06]"
                        }`}
                      >
                        {link.name}
                        <span
                          className={`absolute left-0 -bottom-1 w-full h-0.5 bg-[#823D06] text-[#823D06] origin-left transition-transform duration-300 ${
                            isActive
                              ? "scale-x-100 text-[#823D06]"
                              : "scale-x-0 group-hover:scale-x-100 "
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}

          {/* Contact Button */}
          {token ? (
            <UserDropdown />
          ) : (
            <Link
              to="/login"
              className="hidden lg:inline-block bg-[#A0DAF7] text-black font-semibold py-2 px-6 lg:py-3 lg:px-10 rounded-full hover:opacity-90 transition"
            >
              Log In
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-[#823D06] z-50"
          onClick={toggleMobileMenu}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Slide Menu */}
      <div
        ref={menuRef}
        className={`fixed top-[72px] left-0 h-auto rounded-br-lg w-72 bg-Primary z-50 p-6 transform transition-transform duration-300 ease-in-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="space-y-6 text-base pt-12">
          {navLinks.map((link, index) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={index}
                to={link.href}
                onClick={closeMobileMenu}
                className={`block transition duration-300 ${
                  isActive
                    ? "text-[#FFD8B1] font-semibold"
                    : "text-white hover:text-[#FFB066]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            to="/contact"
            onClick={closeMobileMenu}
            className="block w-full mt-4 bg-[#823D06] text-white font-medium py-2 px-4 rounded-full text-center hover:opacity-90 transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
