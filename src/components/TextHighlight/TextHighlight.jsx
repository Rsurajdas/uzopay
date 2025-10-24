import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../Button/Button";

gsap.registerPlugin(ScrollTrigger);

const data = [
  {
    title: "Comprehensive Documentation",
    description:
      "Access clear, detailed documentation that simplifies integration and accelerates your payout setup.",
  },
  {
    title: "Quick Start SDKs",
    description:
      "Leverage our ready-to-use SDKs for various programming languages, enabling quick and smooth payout implementation.",
  },
  {
    title: "Sandbox Environment",
    description:
      "Test and refine your payout integration in a secure sandbox environment before going live, ensuring a seamless launch.",
  },
];

export default function TextHighlight() {
  const containerRef = useRef(null);
  const sectionsRef = useRef([]);

  useEffect(() => {
    const sections = sectionsRef.current;

    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0.2 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: "top center+=100",
            end: "bottom center",
            scrub: true,
          },
        }
      );
    });
  }, []);

  return (
    <div className="relative flex" ref={containerRef}>
      <div className="pt-[3rem] flex gap-[3rem] flex-col items-start">
        {data.map((item, i) => (
          <div
            key={i}
            className="flex flex-col gap-[0.8rem]"
            ref={(el) => (sectionsRef.current[i] = el)}
          >
            <h3 className="text-preset-4">{item.title}</h3>
            <p className="text-preset-5 text-[rgba(255,255,255,0.7)]">
              {item.description}
            </p>
          </div>
        ))}
        <Button text={"Get Started"} variant="blue" />
      </div>
    </div>
  );
}
