import { feedbacks } from "@/config/feedbacks";
import React, { useRef, useState, useEffect } from "react";

const Arrow = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      height="24"
      viewBox="0 0 24 24"
      width="24"
      focusable="false"
      aria-hidden="true"
    >
      <path
        clip-rule="evenodd"
        d="M22.146 11.146a.5.5 0 01-.353.854H20v7.5a1.5 1.5 0 01-1.5 1.5H14v-8h-4v8H5.5A1.5 1.5 0 014 19.5V12H2.207a.5.5 0 01-.353-.854L12 1l10.146 10.146Z"
        fill-rule="evenodd"
      ></path>
    </svg>
  );
};

export default function FeedbacksButtonsGroups() {
  const [margin, setMargin] = useState(0);
  const groupRef = useRef();
  const parentRef = useRef();
  const displacement = -80;

  const groupBounding = useRef();
  const parentBounding = useRef();

  useEffect(() => {
    groupBounding.current = groupRef.current.getBoundingClientRect();
    parentBounding.current = parentRef.current.getBoundingClientRect();
  }, []);

  const handleScrollButton = () => {
    const targetMargin = margin + displacement;
    const { width } = groupBounding.current;
    const { width: parentWidth } = parentBounding.current;

    if (Math.abs(targetMargin) < width - parentWidth) {
      console.log(Math.abs(targetMargin), width - parentWidth);
      setMargin(targetMargin);
    }

    groupRef.current.style.left = `${targetMargin}px`;
  };

  return (
    <>
      <div
        className={`overflow-hidden transition-all relative`}
        ref={parentRef}
      >
        <button
          className="absolute right-0 z-10 h-full w-[64px] bg-gradient-to-r from-transparent/10 to-[#0f0f0f] flex justify-end"
          onClick={handleScrollButton}
        >
          <Arrow/>
        </button>
        <div className="flex gap-3 duration-75 relative w-fit" ref={groupRef}>
          {feedbacks.map((feed) => (
            <button className="bg-[#272727] rounded-lg px-4 py-2 text-xs text-nowrap">
              {feed}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
