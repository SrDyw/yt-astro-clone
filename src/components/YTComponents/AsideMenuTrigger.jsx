import { useMenuStore } from "@/store/menuStore";
import React from "react";

const Bars = () => {
  return (
    <svg
  xmlns="http://www.w3.org/2000/svg"
  height="24"
  viewBox="0 0 24 24"
  width="24"
  focusable="false"
  aria-hidden="true"
  fill="currentColor"
  ><path d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z"></path></svg>
  );
};

export default function AsideMenuTrigger() {
  const { isEnabled, setIsEnabled } = useMenuStore((state) => state);

  const onTrigger = () => {
    setIsEnabled(!isEnabled);
  };

  return (
    <button
      onClick={onTrigger}
      class="p-2 hover:bg-[#ffffff1a] rounded-full cursor-pointer"
    >
      <Bars />
    </button>
  );
}
