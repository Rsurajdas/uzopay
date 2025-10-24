import React from "react";

export default function NavItem({ text, isActive }) {
  return (
    <li>
      <a
        href="#"
        className={`text-[1.6rem]/[1] font-medium -tracking-[1%] ${
          isActive ? "text-brand-blue" : ""
        }`}
      >
        {text}
      </a>
    </li>
  );
}
