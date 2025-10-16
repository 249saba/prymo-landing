"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<any>(null);
  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Career", href: "/careers" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "FAQ’s", href: "/faq" },
  ];
  useEffect(() => {

    const handleClickOutside = (event: { target: any; }) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="bg-[#1C1C1C] sm:pr-4 w-full  lg:px-20 py-2  sticky top-0 z-50">
      <div className="flex lg:gap-14 sm:justify-between lg:justify-evenly items-center">
        {/* Logo */}
        <div className="flex items-center ">
          <div className="relative -top-1 -right-3 lg:block sm:hidden">
            <img
              src="/images/logo.svg"
              alt="logo"
              className="w-[100px] h-[80px] cursor-pointer  "
              onClick={() => {
                window.location.href = "/";
              }}
            />
          </div>
          <div className="relative -top-1 right-0 -left-2  lg:hidden sm:block">
            <img
              src="/images/logo.svg"
              alt="logo"
              className=" cursor-pointer "
              onClick={() => {
                window.location.href = "/";
              }}
            />
          </div>
          <h2 className="lg:text-[26px] lg:hidden relative -left-5  sm:text-[20px] font-bold text-white">
            Prymo Sports
          </h2>
           <h2 className="lg:text-[26px] sm:hidden lg:flex   sm:text-[20px] font-bold text-white">
            Prymo Sports
          </h2>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 text-white text-[18px] font-semibold">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`hover:text-[#2976BA] ${
                  pathname === item.href ? "text-[#2976BA]" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Join Button & Language Icon (Desktop) */}
        <div className="hidden md:flex items-center gap-6">
          <div>
            <a href={"https://www.apple.com/app-store/"} target="_blank">
              {" "}
              <div className="text-[16px] underline bg-[#0056A5] text-white font-semibold py-2 px-4 rounded-full">
                Join the Community
              </div>{" "}
            </a>
          </div>

          <Image
            alt="language"
            src="/images/language.svg"
            width={50}
            height={50}
          />
        </div>

        {/* Mobile Menu Icon */}
        <div className="lg:hidden sm:flex items-center gap-2">
          <Image
            alt="language"
            src="/images/language.svg"
            width={30}
            height={8}
          />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-[#1C1C1C] rounded-lg px-14 p-4 text-white space-y-4"       ref={menuRef}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block hover:text-[#2976BA] ${
                pathname === item.href ? "text-[#2976BA]" : "text-white"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          {/* <div className="w-full h-px bg-white/20" /> */}
          <div className="relative -left-10">
            <a href={"https://www.apple.com/app-store/"} target="_blank">
              {" "}
              <div className="text-center w-[80%] px-2 py-2 underline bg-[#0056A5] rounded-full font-semibold">
                Join the Community
              </div>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
