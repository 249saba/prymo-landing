"use client"
import React from 'react'

interface CarouselCardProps {
  data: {
    title: string;
    text: string;
  };
  isActive: boolean;
  onClick: () => void;
}

const CarouselCard = ({ data, isActive, onClick }: CarouselCardProps) => {
  return (
    <div 
      className={`h-[224px] sm:w-[97%] lg:w-[350px] rounded-[20px] text-white text-center flex flex-col sm:justify-center lg:justify-normal lg:pt-10 px-4 gap-2 space-y-4 cursor-pointer transition-colors duration-300 ${
        isActive ? 'bg-[#2976BA]' : 'bg-[#212121]'
      }`}
      onClick={onClick}
    >
      <h4 className='text-[22px] font-bold'>{data.title}</h4>
      <p className='text-xl font-normal'>{data.text}</p>
    </div>
  )
}

export default CarouselCard
