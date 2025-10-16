"use client";
import Image from "next/image";
import React from "react";

const Purpose = () => {
  return (
    <div className="bg-black sm:pt-16 sm:pb-10 lg:py-28">
      <div className="text-center">
        <div className="space-y-5">
          <div className="">
            <h2 className="sm:text-[40px] lg:text-[50px] font-bold text-white -mb-2">
              Train with Purpose.
            </h2>
            <h2 className="sm:text-[40px] lg:text-[50px]  font-bold text-[#135AAC]">
              Compete with Confidence.
            </h2>
          </div>
          <p className="sm:text-[17px] lg:text-[20px] px-4 font-medium text-white ">
           Whether you're building your base or chasing a podium finish, Prymo keeps you consistent, <br className="sm:hidden lg:block" />
           motivated and on track.<br/>
            Log every session, join exciting challenges, work toward your goals and track real progress - <br className="sm:hidden lg:block"/> all in one powerful app.
          </p>
          <div>

                     <a href={"https://play.google.com/store"} target="_blank">          <button className="text-[18px] underline bg-[#2976BA] text-white font-semibold py-4 px-8 rounded-full w-fit cursor-pointer">
   Download app
          </button> </a>
          </div>
  
 
        </div>
      </div>
      <div className="grid sm:grid-cols-1 lg:grid-cols-3 px-4 sm:py-10 lg:py-0">
        <div className="flex flex-col sm:order-2 lg:order-1 justify-center sm:gap-3 lg:gap-5  sm:items-center lg:items-start z-10 lg:pl-20 sm:mt-10 lg:mt-56">
          <Image alt="phones2" src="/images/track.svg" width={30} height={30} />
          <h4 className="text-white sm:w-2/3 lg:w-full sm:text-[30px] leading-[40px]  lg:text-[32px] font-bold sm:text-center lg:text-left">
            Smart Progress Tracking
          </h4>
          <p className="text-white text-[16px] font-medium sm:text-center lg:text-left">
            Prymo automatically logs your training sessions, skill work, and
            challenges - turning every rep, roll, and drill into meaningful
            data. Whether you’re sprinting, sparring, lifting, or training on
            the mat, your progress is tracked across key categories like
            strength, power, speed, endurance and technical development. No
            spreadsheets. No guesswork. Just real results you can see
          </p>
        </div>
        <div className="flex flex-col sm:mt-5 lg:mt-0 sm:order-1 lg:order-2 justify-center items-center z-10">
          <Image
            alt="phones2"
            src="/images/phones3.png"
            width={600}
            height={600}
          />
        </div>
        <div className="flex flex-col sm:order-2 lg:order-3 justify-center sm:gap-3 lg:gap-5  sm:items-center lg:items-start z-10 lg:pl-5 lg:pr-10 sm:mt-10 lg:mt-44">
          <Image alt="phones2" src="/images/track.svg" width={30} height={30} />
          <h4 className="text-white sm:w-full lg:w-full sm:text-[30px] lg:text-[32px]  leading-[40px] sm:text-center lg:text-left lg:px-0 font-bold">
            Personalised Performance Insights
          </h4>
          <p className="text-white text-[16px] font-medium sm:text-center lg:text-left">
            Get insights that actually matter to your sport, level, and goals.
            Prymo breaks down your performance trends, highlights areas for
            improvement, and shows you how you’re progressing week to week.
            Whether you’re training solo or with a coach, you’ll see what’s
            working and what to focus on next.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Purpose;
