"use client";
import React, { useState } from "react";
import Image from "next/image";
import { faqData, FAQItem } from "@/data/faq";

interface FAQDropdownProps extends FAQItem {
  isOpen: boolean;
  onClick: () => void;
}

const FAQDropdown = ({
  question,
  answer,
  isOpen,
  onClick,
}: FAQDropdownProps) => {
   const isString = typeof answer === "string";
  const answerText = isString ? answer : answer.text;
  const answerList = !isString && answer.list;
  return (
    <div className={`w-full max-w-[800px] mb-4 bg-[#292929] rounded-2xl ${isOpen? 'border border-[#2976BA]':''}`}>
      <button
        onClick={onClick}
        className={`w-full text-white sm:px-2 lg:px-8 ${
          isOpen ? "pt-5" : "py-5"
        } flex justify-between  items-center`}
      >
        <span className="text-[20px] w-[90%] font-bold text-left ">{question}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isOpen ? 'bg-[#2976BA]' : 'bg-white'}`}>
          <Image
            src={isOpen ? "/images/arrow2.svg" : "/images/arrow2blue.svg"}
            alt="arrow"
            width={isOpen ? 17 : 6}
            height={isOpen ? 17 : 6}
          />
        </div>
      </button>
      <div
        className={`text-white overflow-hidden transition-all duration-300 ${
          isOpen ? " opacity-100" : "max-h-0 opacity-0"
        }`}
      >
            <div className="lg:px-8 sm:px-2 pt-2 pb-5 text-[17.29px] font-normal space-y-2">
          {answerText && <p>{answerText}</p>}
          {answerList && (
            <ul className="list-disc ml-6 space-y-1">
              {answerList.map((item:any, idx:number) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-black">
      <div className="lg:bg-[url('/images/faq.png')] sm:bg-[url('/images/faqmobilebg.png')] bg-no-repeat w-full bg-cover bg-center relative h-[400px] flex flex-col justify-center items-center text-center">
        <div className="absolute inset-0 bg-[#1C1C1C]/70" />
        <h4 className="text-[60px] font-bold text-white z-30">FAQ's</h4>
      </div>
      <div className="lg:px-24  lg:pt-20 pb-[30%]">
        <div className="px-6 text-white bg-[#1C1C1C] rounded-2xl">
          <div className="flex flex-col items-center sm:py-8 lg:py-14">
            <h4 className="sm:text-[25px] lg:text-[40px] font-bold text-white sm:mb-8 lg:mb-8">
              For Everyone
            </h4>
            <div className="w-full flex flex-col items-center ">
              {faqData.forEveryone.map((faq, index) => (
                <FAQDropdown
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onClick={() => handleToggle(index)}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center sm:pb-8 lg:py-14">
            <h4 className="sm:text-[25px] lg:text-[40px] font-bold text-white sm:mb-8 lg:mb-8">
              For Athletes
            </h4>
            <div className="w-full flex flex-col items-center ">
              {faqData.forAthletes.map((faq, index) => (
                <FAQDropdown
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index + faqData.forEveryone.length}
                  onClick={() => handleToggle(index + faqData.forEveryone.length)}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center sm:pb-8 lg:py-14">
            <h4 className="sm:text-[25px] text-center w-full lg:text-[40px] font-bold text-white sm:mb-8 lg:mb-8">
              Gym/Club Owners & Coaches
            </h4>
            <div className="w-full flex flex-col items-center ">
              {faqData.forGymOwners.map((faq, index) => (
                <FAQDropdown
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index + faqData.forEveryone.length + faqData.forAthletes.length}
                  onClick={() => handleToggle(index + faqData.forEveryone.length + faqData.forAthletes.length)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
