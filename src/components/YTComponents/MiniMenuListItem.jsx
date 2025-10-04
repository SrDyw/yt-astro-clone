import React from "react";

export default function MiniMenuListItem({ Icon, title, href }) {
  return (
    <li className="relative w-16 h-[74px] hover:bg-[#272727] rounded-lg">
      <a href={href} className="size-full flex flex-col justify-center items-center gap-[4px]">
        <Icon />
        <p className="text-[10px]">{title}</p>
      </a>
    </li>
  );
}
