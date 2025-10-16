"use client";
import EarlyAccess from "@/components/EarlyAccess";
import ForAthletes from "@/components/ForAthletes";
import ForGymOwn from "@/components/ForGymOwn";
import HeroSection from "@/components/HeroSection";
import Purpose from "@/components/Purpose";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <div className="content-container overflow-hidden">
      <HeroSection />
      <EarlyAccess />
      <div className=" w-full sm:h-[80px] lg:h-[120px] relative overflow-hidden">
        {/* <div className=" w-full " /> */}
        <div className="absolute inset-0 bg-[#0056A5]  translate-y-3 flex items-center justify-center gap-6 overflow-hidden">
          <div
            className="flex whitespace-nowrap"
            style={{
              animation: "infinite-scroll 20s linear infinite",
            }}
          >
            {/* First set */}
            <p className="text-white sm:text-[21px] lg:sm:text-[21px] lg:text-[32px] font-bold mx-20">
        Football
            </p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">
           Rugby League
            </p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">Brazilian Jiu Jitsu</p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">Boxing</p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">Padel</p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">
             Weightlifting
            </p>
   <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">Yoga</p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">
             Pilates
            </p>
            {/* Duplicated set (for seamless looping) */}
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">
        Football
            </p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">
           Rugby League
            </p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">Brazilian Jiu Jitsu</p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">Boxing</p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">Padel</p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">
             Weightlifting
            </p>
                <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">
             Yoga
            </p>
            <p className="text-white sm:text-[21px] lg:text-[32px] font-bold mx-20">
           Pilates
            </p>
          </div>
        </div>
      </div>
      <Purpose />
      <WhyUs />
      <ForAthletes />
      <ForGymOwn />
    </div>
  );
}
