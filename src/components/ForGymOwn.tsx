"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CarouselCard from "./CarouselCard";
import { gymOwnerData } from "@/data/gymOwner";
const ForGymOwn = () => {
  const [activeCard, setActiveCard] = React.useState<number | null>(0);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className="bg-black  sm:mt-20 lg:mt-28 pb-[25%]">
      <style jsx global>{`
        .slick-dots {
          bottom: -40px;
        }
        .slick-dots li {
          margin: 0 4px;
          width: 5px;
          height: 5px;
        }
        .slick-dots li button:before {
          content: "";
          color: transparent;
          opacity: 0.5;
          font-size: 8px;
          border: 1px solid white;
          border-radius: 100%;
          width: 8px;
          height: 8px;
        }
        .slick-dots li.slick-active button:before {
          background-color: #3b82f6;
          opacity: 1;
          border: none;
        }
      `}</style>
      <div className="text-center">
        <div className="space-y-5 ">
          <div className="sm:px-2 lg:px-0">
            <h2 className="sm:text-[40px] sm:leading-[45px] lg:leading-normal  lg:text-[50px] font-bold text-white ">
              For Coaches & Gym Owners
            </h2>
            <p className="sm:text-[17px] lg:text-[16px] sm:mt-4 lg:mt-0 font-medium text-white">
              View athlete progress journals, filter by skill, session type,
              class or review score - <br className="lg:block sm:hidden" /> use
              that data to guide your programming
            </p>
          </div>
        </div>
      </div>
      <div className="lg:pr-20 sm:mx-5 lg:mx-0 lg:pl-20 text-white flex flex-col justify-center sm:pt-5 lg:pt-12">
        <Slider {...settings}>
          {gymOwnerData.map((data, index) => (
            <CarouselCard
              key={index}
              data={data}
              isActive={activeCard === index}
              onClick={() => setActiveCard(index)}
            />
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default ForGymOwn;
