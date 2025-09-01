"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import logo from "@/public/images/logo/logo.png";
import { useSession } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const navLinks = [
    { id: 1, label: "ABOUT", href: "/about" },
    { id: 2, label: "COURSES", href: "/course" },
    { id: 3, label: "EVENT", href: "/events" },
    { id: 4, label: "CAREER", href: "/career" },
    { id: 5, label: "CONTACT", href: "/contact" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50 mt-3 md:mt-5 lg:mt-11">
      <div className="md:max-w-6xl px-2 mx-auto">
        <nav className="md:py-4 py-[0.3rem] px-3 sm:px-6 flex items-center justify-between bg-white rounded-lg shadow-[0_4px_18px_5px_#0000004D]">
          <div className="flex items-center w-32 sm:w-56">
            <Link href="/">
              <Image src={logo} alt="Logo" priority />
            </Link>
          </div>

          <div className="flex gap-4 items-center">
            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-12 items-center text-xs lg:text-paragraph font-base font-montserrat_sans_serif">
              {navLinks.map(({ id, label, href }) => (
                <Link
                  key={id}
                  href={href}
                  className={`hover:text-primary lg:mt-1`}
                >
                  {label}
                </Link>
              ))}
            </div>

            {/* Desktop Auth Link */}
            <div className="hidden lg:flex space-x-6 text-sm">
              {session?.user?.email ? (
                <Link
                  href="/dashboard"
                  onClick={handleLinkClick}
                  className="text-xs font-semibold font-montserrat_sans_serif text-white px-14 py-3 rounded-lg bg-primary"
                >
                  DASHBOARD
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={handleLinkClick}
                  className="text-xs font-semibold font-montserrat_sans_serif text-white px-14 py-3 rounded-lg bg-primary"
                >
                  LOG IN
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            ref={buttonRef}
            className="lg:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div className="relative">
          {isOpen && (
            <div
              ref={menuRef}
              id="mobileMenu"
              className="lg:hidden absolute top-2 md:top-2 left-0 w-full bg-white shadow-md rounded-lg px-4 py-4 text-sm space-y-3"
            >
              {navLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={handleLinkClick}
                  className={`block font-normal hover:text-primary`}
                >
                  {label}
                </Link>
              ))}

              <div className="pt-3 border-t border-gray-200 space-y-2">
                {session?.user?.email ? (
                  <Link
                    href="/dashboard"
                    onClick={handleLinkClick}
                    className={`block font-normal hover:text-primary`}
                  >
                    DASHBOARD
                  </Link>
                ) : (
                  <Link
                    href="/login"
                    onClick={handleLinkClick}
                    className={`block font-normal hover:text-primary`}
                  >
                    LOG IN
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
