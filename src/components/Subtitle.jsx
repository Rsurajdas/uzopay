export default function Subtitle({ text }) {
  return (
    <span className="rounded-[10rem] border-gradient-black-blue inline-block">
      <span className="inline-block py-[1rem] px-[1.5rem] bg-[#010B14] blue-gradient rounded-[10rem] text-[#B5B0B7]">
        {text}
      </span>
    </span>
  );
}
