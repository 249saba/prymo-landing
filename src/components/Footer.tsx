"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Footer = () => {
  const pathname = usePathname();
  const navItems = [
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "FAQ’s", href: "/faq" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ];
  return (
    <div className="relative overflow-hidden lg:overflow-visible  lg:bg-[#1C1C1C] lg:mt-10  w-full sm:h-[950px] lg:h-[600px] flex lg:items-center lg:justify-center">
      <div className="absolute z-30 lg:-top-[38%]  left-1/2 transform -translate-x-1/2  items-center justify-center bg-[#2976BA] sm:w-[90%] lg:w-[1100px] sm:h-[50%] lg:h-[425px] rounded-[20px] flex flex-col  gap-6">
        <div className="text-white text-center">
          <h3 className="sm:text-[40px] px-8 lg:text-[48px] font-bold mb-2">
            Download the Prymo Sports App Now
          </h3>
          <p
            className="sm:text-[17px] sm:px-2   lg:text-[24px] font-medium lg:px-36
          "
          >
            Join as an Athlete, Gym/Club Owner or Coach - train smarter with
            Prymo Sports. Get real-time feedback, stay motivated and elevate
            your performance to new heights. Download the app now!
          </p>
        </div>
        <div className="flex items-center sm:mx-4 justify-center gap-4 mb-10">
          <a href={"https://play.google.com/store"} target="_blank">
            <Image
              alt="appstore"
              src="/images/play.svg"
              width={160}
              height={40}
              style={{ height: "auto", width: "100%" }}
            />
          </a>

          <a href={"https://www.apple.com/app-store/"} target="_blank">
            <Image
              alt="appstore"
              src="/images/applestore.svg"
              width={160}
              height={40}
              style={{ height: "auto", width: "100%" }}
            />
          </a>
        </div>
      </div>
      <div className="sm:hidden  lg:grid grid-cols-3  w-full mt-60 px-20">
        <div className="flex flex-row  relative -left-10  mb-10  justify-start ">
          <div className="relative -top-8 -right-5">
            <img
              src="/images/logo.svg"
              alt="logo"
              className="w-[130px] h-[100px] cursor-pointer"
              // onClick={() => {
              //   window.location.href = "/";
              // }}
            />
          </div>

          <div className="flex flex-col items-start gap-2 ">
            <h2 className="text-[30px] font-bold text-white">Prymo Sports</h2>
            <div className="flex gap-3 items-start">
              <a
                href={
                  "https://www.facebook.com/share/1EuLMJWomW/?mibextid=wwXIfr"
                }
                target="_blank"
              >
                <Image
                  src="/images/Facebook.svg"
                  alt="logo"
                  height={30}
                  width={30}
                />
              </a>
              <a
                href={
                  "https://www.instagram.com/prymosports?igsh=aGIzbnFrN2s4OGZt&utm_source=qr"
                }
                target="_blank"
              >
                <Image
                  src="/images/instagram.svg"
                  alt="logo"
                  height={30}
                  width={30}
                />
              </a>

              <a
                href={"https://www.linkedin.com/company/prymosports/"}
                target="_blank"
              >
                <Image
                  src="/images/linkedin.svg"
                  alt="logo"
                  height={30}
                  width={30}
                />
              </a>
            </div>
          </div>
        </div>
        <div className="text-white flex justify-center mt-3">
          <ul className="text-[18px] font-medium space-y-4">
            <li className="text-[20px] font-bold">Quick Links</li>
            {navItems.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className={`hover:text-[#2976BA] ${
                    pathname === href ? "text-[#2976BA]" : "text-white"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
            {/* <li   className={`hover:text-[#2976BA]  "text-white"
                `}>Terms & Conditions</li>
            <li    className={`hover:text-[#2976BA]  "text-white"
                `}>Privacy Policy
</li> */}
          </ul>
        </div>
        <div className="text-white flex justify-center mt-3">
          <ul className="text-[18px] font-medium space-y-4">
            <li className="text-[20px] font-bold">Contact Us</li>
            <li>Sales@prymosports.com</li>
          </ul>
        </div>
      </div>
      <div className="lg:hidden sm:block bg-[#1C1C1C] pb-10 w-full  overflow-hidden relative z-20 transform translate-y-1/2 -top-48 pt-60 ">
        <div className="flex flex-row  relative -left-10  mb-10  justify-start ">
          <div className="relative -top-8 -right-5 ">
            <img
              src="/images/logo.svg"
              alt="logo"
              className="w-[130px] h-[100px]  cursor-pointer"
              onClick={() => {
                window.location.href = "/";
              }}
            />
          </div>

          <div className="flex flex-col items-start gap-3 ">
            <h2 className="text-[30px] font-bold text-white">Prymo Sports</h2>
            <div className="flex gap-3 items-start">
                 <a
                href={
                  "https://www.facebook.com/share/1EuLMJWomW/?mibextid=wwXIfr"
                }
                target="_blank"
              >
                      <Image
                src="/images/Facebook.svg"
                alt="logo"
                height={30}
                width={30}
              />
              </a>
        
              <a
                href={
                  "https://www.instagram.com/prymosports?igsh=aGIzbnFrN2s4OGZt&utm_source=qr"
                }
                target="_blank"
              >
                   <Image
                src="/images/instagram.svg"
                alt="logo"
                height={30}
                width={30}
              />
              </a>
           
                <a
                href={"https://www.linkedin.com/company/prymosports/"}
                target="_blank"
              >
                  <Image
                src="/images/linkedin.svg"
                alt="logo"
                height={30}
                width={30}
              />
              </a>
            
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2">
          <div className="text-white flex justify-center">
            <ul className="sm:text-[17px] lg:text-[18px] font-medium space-y-4">
              <li className="text-[20px] font-bold">Quick Links</li>
              {navItems.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className={`hover:text-[#2976BA] ${
                      pathname === href ? "text-[#2976BA]" : "text-white"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              {/* <li   className={`hover:text-[#2976BA]  "text-white"
                `}>Terms & Conditions</li>
            <li    className={`hover:text-[#2976BA]  "text-white"
                `}>Privacy Policy
</li> */}
            </ul>
          </div>
          <div className="text-white flex justify-center pr-4">
            <ul className="sm:text-[17px] lg:text-[18px] font-medium space-y-4">
              <li className="text-[20px] font-bold">Contact Us</li>
              <li>Sales@prymosports.com</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
