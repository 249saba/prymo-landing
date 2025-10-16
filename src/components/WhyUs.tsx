"use client";
import { whyUsData } from "@/data/whyus";
import Image from "next/image";
import React from "react";

const WhyUs = () => {
  return (
    <div className="bg-black sm:pt-0 sm:pb-5 lg:py-5">
      <div className="grid sm:grid-cols-1 lg:grid-cols-2 sm:py-0 lg:py-10  lg:px-0">
        <div className="flex flex-col z-10   lg:pl-20 space-y-3">
          <h4 className="text-white sm:text-center lg:text-left sm:text-[35px] lg:text-[50px] font-bold leading-14">
            Why Athletes and Coaches <br className="sm:block lg:hidden"/>Choose Prymo Sports
          </h4>
          <p className="text-white sm:px-4 lg:px-0 sm:text-center lg:text-left sm:text-[17px] lg:text-[16px] font-medium">
            Prymo isn’t just another tracking app - it’s a full performance
            ecosystem that makes growth easy to see, share, and sustain. Here’s
            what sets us apart:
          </p>
          <div className="space-y-4 pt-6 sm:px-4 lg:px-0">
            {whyUsData.map((data) => (
              <div className="flex items-center gap-2" id={data.id} key={data.id}>
                <img src="/images/check.svg" alt="" className="sm:w-5 h-5" />
                <p className="text-white sm:text-[17px]  lg:text-[20px] font-medium">
                  {data.text}.
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center items-center sm:mt-10 lg:mt-0 px-10 z-10">
          <Image
            alt="phones2"
            src="/images/stat.png"
            width={500}
            height={500}
          />
        </div>
      </div>
    </div>
  );
};

export default WhyUs;
