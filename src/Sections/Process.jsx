import Subtitle from "../components/Subtitle";

export default function Process() {
  return (
    <section className="pt-[15rem] pb-[2.6rem] pl-[7.4rem] pr-[8.8rem]">
      <div className="flex justify-between">
        <div className="flex flex-col items-start gap-[3.4rem] pt-[3.9rem] relative z-1">
          <Subtitle text="Reliable, and Efficient" />
          <div className="w-[60.4rem]">
            <h2 className="text-preset-2 mb-[1.4rem]">
              Simplify the <br /> payments process
            </h2>
            <p className="text-preset-5 leading-[1]">
              Tools crafted to simplify and enhance your payout processes.
            </p>
          </div>
          <div className="absolute left-1/2 -translate-x-[20%] w-[35rem] h-[35rem] blur-[15rem] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(57,122,155,0.47)_0%,#2D1652_100%)] -z-1"></div>
          <img
            src="./assets/images/title-img.png"
            alt="title-img"
            className="absolute t-0 left-[33%] z-1 -translate-y-[50%]"
          />
        </div>
        <div className="border border-[#222] rounded-[2.4rem] pt-[2.4rem] pl-[2.4rem]">
          <img src="./assets/images/sdk.png" alt="sdk" />
        </div>
      </div>
    </section>
  );
}
