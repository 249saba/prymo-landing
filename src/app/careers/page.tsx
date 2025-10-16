"use client";
import RoleApplicationModal from "@/components/SalesAndPartnerships";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";

const Careers = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [role, setRole] = useState({ title: "", description: "" });
  const [appliedRoles, setAppliedRoles] = useState<string[]>([]);
  const roles = [
    {
      title: "Sales & Partnerships Rep",
      description:
        "We’re building something big in the fitness world, help us connect with gyms and clubs and grow together.",
      cta: "Apply Now",
    },
    {
      title: "Marketing & Content Creator",
      description:
        "Help tell the Prymo story through social media, email, and video.",
      cta: "Apply Now",
    },
    {
      title: "Coach Contributor",
      description:
        "Be part of building our skill libraries, challenge packs, and feedback systems.",
      cta: "Register your interest",
    },
    {
      title: "Athlete Beta Tester",
      description:
        "Join Prymo before launch and help us test new features, track performance, and improve the athlete experience - across any of our 12 supported sports.",
      cta: "Expression of Interest",
    },
  ];
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    // Cleanup on unmount just in case
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen]);
  const handleClose = () => {
    setIsOpen(false);
  };
  return (
    <>
      <div className=" bg-black">
        <Toaster position="top-center" />
        <div className="lg:bg-[url('/images/career_bg.png')] sm:bg-[url('/images/career_mobile_bg.png')] bg-no-repeat bg-cover bg-center relative h-[400px] flex flex-col justify-center items-center text-center">
          <div className="absolute inset-0 bg-[#1C1C1C]/70" />
          <h4 className="sm:text-[40px] lg:text-[60px] font-bold text-white z-30">Career</h4>
        </div>
        <div className=" text-white flex sm:flex-col items-center justify-center lg:flex-row pb-[25%] pt-16 lg:px-20 gap-8 ">
          <div className="sm:w-full lg:w-6xl lg:mx-auto space-y-10">
            <div className="text-center">
              <h2 className="sm:text-[35px] lg:text-5xl font-bold mb-4">
                Join the Prymo Team
              </h2>
              <p className="text-[#FFFFFF] max-w-2xl mx-auto font-medium text-sm lg:text-2xl">
                We’re building something big and we’re looking for passionate
                people to help us grow.
              </p>
            </div>

            <div className="lg:space-y-8 w-full sm:px-3 lg:px-0">
              <h3 className="sm:text-lg lg:text-4xl font-bold">Open Roles</h3>

              <ul className="space-y-6 w-full">
                {roles.map((role, index) => {
                  const isApplied = appliedRoles.includes(role.title);
                  return (
                    <li
                      key={index}
                      className={`flex  flex-row justify-between items-center sm:pt-4  lg:pt-8  ${
                        index > 0 ? "border-t border-white/20" : ""
                      }`}
                    >
                      <div className="sm:w-[70%]">
                        <h4 className="font-semibold sm:text-sm lg:text-2xl text-[#FFFFFF] mb-2">
                          {role.title}
                        </h4>
                        <p className="text-[#FFFFFF] sm:text-xs  lg:text-lg font-medium max-w-2xl">
                          {role.description}
                        </p>
                      </div>

                      <button
                        className={`mt-4 md:mt-0 sm:text-xs lg:text-lg cur flex items-center justify-center font-bold ${
                          isApplied ? "bg-[#34A853]" : "bg-[#2976BA] cursor-pointer"
                        } sm:px-3 lg:px-5 py-2 rounded-[100px] sm:w-auto lg:w-[200px] hover:opacity-90 whitespace-nowrap`}
                        disabled={isApplied}
                        onClick={() => {
                          setIsOpen(true);
                          setRole(role);
                        }}
                      >
                        {isApplied ? "Applied" : role.cta}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
      {isOpen ? (
        <RoleApplicationModal
          open={isOpen}
          onClose={handleClose}
          role={role}
          setAppliedRoles={setAppliedRoles}
        />
      ) : (
        ""
      )}
    </>
  );
};

export default Careers;
