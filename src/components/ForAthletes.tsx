"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CarouselCard from "./CarouselCard";
import { athleteData } from "@/data/athlete";
const ForAthletes = () => {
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
    <div className="bg-black sm:pt-10 sm:pb-0  lg:py-10 ">
      <style jsx global>{`
        .slick-dots {
          bottom: -40px;
        }
        .slick-dots li {
          margin: 0 4px;
        }
        .slick-dots li button:before {
          content: '';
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
        <div className="space-y-5">
          <div className="">
            <h2 className="sm:text-[40px] lg:text-[50px] font-bold text-white lg:-mb-2">
              For Athletes
            </h2>
            <p className="sm:text-[17px] lg:text-[16px] font-medium text-white">
              Your entire training journey in one place - <br />
              sport, sessions, skills and feedback - all logged automatically
            </p>
          </div>
        </div>
      </div>
      <div className="lg:pr-20 lg:pl-20  text-white flex flex-col sm:mx-5 lg:mx-0 justify-center sm:pt-5 lg:pt-12">
        <Slider {...settings}>
          {athleteData.map((data, index) => (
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

export default ForAthletes;
