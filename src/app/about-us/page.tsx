"use client"
import Image from "next/image";
import React from "react";

const AboutUs = () => {
  return (
    <div className=" bg-black">
      <div className="lg:bg-[url('/images/about.png')] sm:bg-[url('/images/about_mobile_bg.png')] bg-no-repeat bg-cover bg-center relative h-[400px] flex flex-col justify-center items-center text-center">
        <div className="absolute inset-0 bg-[#1C1C1C]/70" />
        <h4 className="sm:text-[40px] lg:text-[60px] font-bold text-white z-30">About Us</h4>
      </div>
      <div className="px-6 text-white">
        <div className="text-center space-y-8 lg:px-16 sm:py-10 lg:py-20 lg:text-lg lg:font-medium">
          <p>
            Prymo Sports was founded by Aidan and Tim, two passionate sports
            enthusiasts with a shared background in Brazilian Jiu Jitsu and
            performance training. The spark came after a late-night conversation
            with their coach, who highlighted the value of journaling to track
            progress. That simple idea led to a powerful realisation: athletes
            need a better, smarter way to train, reflect and grow.
          </p>
          <p>That moment became the blueprint for Prymo. </p>
          <p>
            We built Prymo to give athletes what we were missing - a clean,
            powerful platform that makes it easy to log training, track skills,
            receive feedback and connect with your team, coach and performance
            data - all in one place.
          </p>
          <p>
            As athletes ourselves, we know that real growth comes from feedback
            - both giving and receiving it and that community is at the heart of
            every sport. Prymo brings these two pillars together, helping
            individuals and teams stay accountable, improve faster and stay
            connected.{" "}
          </p>
          <p>
            From structured journaling to peer and coach reviews, to gamified
            challenges that drive motivation - Prymo turns progress into a
            shared experience. Whether you're just starting out or chasing the
            podium, Prymo supports every level of athlete - on the field, the
            courts, the gym, the mats or in the ring.{" "}
          </p>
          <p>
            For gyms and coaches, Prymo is more than a tracking tool - it’s a
            way to build stronger communities, deepen member engagement and
            elevate athletic culture.
          </p>
        </div>
      </div>
      <div className="grid sm:grid-cols-1 lg:grid-cols-2 sm:pt-10 lg:pt-0 pb-[25%]">
        <div className="flex flex-col justify-center sm:items-center lg:items-start lg:pl-20 z-10 space-y-6">
          <div className="space-y-8">
            <div className="">
              <h2 className="sm:text-[40px] lg:text-[50px] sm:text-center lg:text-left font-bold text-white -mb-2">
                Why Choose
              </h2>
              <h2 className="sm:text-[40px] lg:text-[50px] sm:text-center lg:text-left font-bold text-[#135AAC]">
                Prymo Sports?
              </h2>
            </div>
          </div>
          <p className="text-[20px] sm:px-2 lg:px-0 sm:text-center lg:text-left font-medium text-white ">
            Prymo Sports is more than just a fitness app - it’s your performance
            partner. From real-time stat tracking to expert feedback and a
            global athlete community, we’ve built the ultimate ecosystem for
            driven individuals.
          </p>
       <div>

                     <a href={"https://play.google.com/store"} target="_blank">       <button className="text-[18px] sm:underline lg:no-underline bg-[#2976BA] text-white font-semibold py-4 px-8 rounded-full w-fit cursor-pointer">
            Download App
          </button></a></div>
    
        </div>
        <div className="flex flex-col justify-center items-end sm:pt-16 lg:pt-0 sm:px-4 lg:pr-20 z-10">
          <Image
            alt="phones2"
            src="/images/about2.png"
            width={450}
            height={450}
          />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
