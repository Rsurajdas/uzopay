export default function Button({ to, text, variant, ...props }) {
  const Type = to ? "a" : "button";
  const defaultStyles =
    "inline-block p-[1px] text-white font-medium text-[1.4rem]/[1.42] tracking-normal cursor-pointer decoration-none rounded-[99rem] overflow-hidden";

  return (
    <Type
      {...props}
      className={`${defaultStyles} ${
        variant === "purple"
          ? "shadow-button-purple border-gradient-black-blue"
          : "shadow-button-blue-outer border-gradient-blue"
      }`}
      href={to}
    >
      <span
        className={`flex items-center gap-[1.2rem] rounded-[99rem] py-[1.2rem] px-[3rem] ${
          variant === "purple"
            ? "bg-[#160C18]"
            : "bg-linear-[180deg,_#000000_-40.91%,#402788_132.95%] backdrop-blur-[2rem] shadow-button-blue-inner"
        }`}
      >
        <span>{text}</span>{" "}
        <img src="./assets/images/chevron-right.png" alt="right arrow" />
      </span>
    </Type>
  );
}
