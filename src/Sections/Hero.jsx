import React from "react";
import Button from "../components/Button/Button";
import Subtitle from "../components/Subtitle";

export default function Hero() {
  return (
    <section className="pl-[6rem] pt-[1.4rem]">
      <div className="flex items-center justify-between">
        <div className="flex gap-[4rem] flex-col">
          <div className="flex gap-[2rem] flex-col w-[60.5rem] items-start">
            <Subtitle text="Pay Smart. Pay Fast" />
            <h1 className="text-preset-1 w-[71.9rem]">
              <span className="bg-gradient-to-r from-white to-brand-purple-500 bg-clip-text text-transparent block">
                End-to-End Payout & Payroll
              </span>{" "}
              <span className="bg-gradient-to-r from-white to-brand-purple-500 bg-clip-text text-transparent block">
                Solutions for Digital Era.
              </span>
            </h1>
            <p className="text-preset-4 font-normal text-[#B5B0B7] w-[40ch]">
              Optimize transactions and payouts with our secure, efficient
              payment gateway solution, ensuring smooth operations.
            </p>
          </div>
          <div className="flex gap-[1.6rem]">
            <Button to="#" text={"Reach out"} variant="purple" />
            <Button text={"Get Started"} variant="blue" />
          </div>
        </div>
        <div className="relative">
          <img
            src="./assets/images/hero-banner-img.png"
            alt="hero-img"
            className=""
          />
          <span className="inline-block w-[27.3rem] h-[49.5rem] rounded-[50%] bg-[#4D27A7] rotate-90 blur-[28rem] absolute bottom-0 left-[20%]"></span>
          <img
            src="./assets/images/robot-shadow.png"
            alt="hero-bot-shadow"
            className="absolute top-[72%] right-0 blur-[1rem] z-5"
          />
          <img
            src="./assets/images/robot-shadow-thick.png"
            alt="hero-bot-shadow"
            className="absolute -bottom-[2.8rem] left-[50%] -translate-x-[40%] blur-[1rem] z-2"
          />
        </div>
      </div>
    </section>
  );
}
