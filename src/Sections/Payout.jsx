import React from "react";
import Subtitle from "../components/Subtitle";
import TextHighlight from "../components/TextHighlight/TextHighlight";

export default function Payout() {
  return (
    <section className="pt-[11.9rem] pb-[10.9rem] pl-[7rem] pr-[7.7rem]">
      <div className="flex justify-between">
        <div className="w-[58.3rem] relative">
          <Subtitle text="Payout Service Centric" />
          <h2 className="text-preset-2 my-[2rem] -tracking-[5%] text-[#C2C4C8]">
            Streamlined for Payout Ease and Efficiency
          </h2>
          <TextHighlight />
        </div>
        <div className="dark">
          <img src="./assets/images/hex.png" alt="hex" />
        </div>
      </div>
    </section>
  );
}
