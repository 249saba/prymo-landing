"use client";
import Image from "next/image";
import React from "react";

const HeroSection = () => {
  return (
    <div className="bg-[#1C1C1C]">
      <div className="grid sm:grid-cols-1 lg:grid-cols-2 sm:py-10 lg:py-28   sm:bg-[url('/images/herosecmobilebg.png')] lg:bg-[url('/images/heroSecbg.png')] bg-no-repeat bg-cover  lg:bg-center relative">
      <div className="absolute inset-0 
    sm:bg-[#1C1C1C]/40 
    lg:bg-[#1C1C1C]/80  
  "></div>
        <div className="flex flex-col  lg:pr-0  justify-center items-center  lg:pl-20 z-10">
          <div className="sm:space-y-4  lg:space-y-5  flex flex-col sm:justify-center sm:items-center lg:items-start lg:justify-start">
            <h5 className="sm:text-[20px] sm:px-4 sm:leading-none lg:leading-normal lg:px-0 lg:text-[23px] font-bold  sm:text-center lg:text-left text-white">
              Track it. Own it. Elevate it.
            </h5>
            <div className="">
              <h2 className="sm:text-[45px] sm:leading-none lg:leading-normal sm:px-4 lg:px-0 lg:text-5xl  sm:text-center lg:text-left font-bold text-white -mb-4">
                Your All-In-One
              </h2>
              <h2 className="sm:text-[40px]  sm:leading-none lg:leading-normal sm:px-4 lg:px-0  sm:text-center lg:text-left lg:text-5xl font-bold text-[#135AAC] sm:mt-7 lg:mt-8">
                Sports & Fitness App
              </h2>
            </div>
            <p className="sm:text-[17px] sm:px-2 lg:px-0 sm:text-center lg:text-left lg:text-[20px] font-medium text-white">
              A performance App that turns athlete & coach feedback into real
              time statistics transforming training into measurable progress,
              skill development and stronger community connection - all in one
              powerful platform.
            </p>
            <div className="flex items-center gap-2 mt-6">
              <div className="bg-[#34A853] rounded-full h-12 w-12 flex items-center justify-center">
                <Image
                  alt="icon"
                  src="/images/soon.svg"
                  width={30}
                  height={30}
                />
              </div>
              <div className="space-x-3">
                <span className="bg-gradient-to-r from-[#1855A5] via-[#81C5E9] to-[#57BD61] bg-clip-text text-transparent sm:text-[38px] lg:text-[45px] font-bold">
                  Coming
                </span>
                <span className="bg-gradient-to-r from-[#1855A5] via-[#81C5E9] to-[#57BD61] bg-clip-text text-transparent sm:text-[38px] lg:text-[45px] font-bold">
                  Soon
                </span>
              </div>
            </div>
            <div className="flex items-center   gap-4">
               <a href={"https://play.google.com/store/games?hl=en"} target="_blank">
                  <img
                alt="appstore"
                src="/images/play.svg"
              
                height={160}
                className="lg:w-[160px] lg:h-[160px] sm:w-[120px]"
              />
               </a>
           <a href={"https://www.apple.com/app-store/"} target="_blank">
              <Image
                alt="appstore"
                src="/images/applestore.svg"
                width={160}
                height={160}
                 className="lg:w-[160px] lg:h-[160px] sm:w-[120px]"
              />
           </a>
           
            </div>
          </div>
        </div>
        <div className="flex flex-col  sm:items-center justify-center lg:items-end sm:pt-10 sm:pb-14 lg:py-0 lg:pr-10 z-10">
          <img
            alt="phones"
            src="/images/phones.png"
            // width={450}
            // height={450}
            className="sm:w-[250px] sm:h-[300px] lg:w-[450px] lg:h-auto"
          />
        </div>
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 h-[80px] w-[72px] border-x-2 border-t-2 border-t-[#0056A5]
        border-x-[#0056A5] rounded-t-full px-2 pt-2"
        >
          <div className="relative w-full h-full">
            <div className="absolute inset-0 bg-white opacity-10 rounded-t-full"></div>
            <div className="relative z-10 w-full h-full flex items-end justify-center pb-2">
              <Image 
                alt="arrow" 
                src="/images/arrow.svg" 
                width={15} 
                height={15}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
