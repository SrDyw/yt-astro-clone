import { feedbacks } from "@/config/feedbacks";
import React, { useRef, useState, useEffect } from "react";

const Arrow = () => {
  return (
    <svg
      height="16"
      viewBox="0 0 16 16"
      width="16"
      focusable="false"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M4.97 12.65 9.62 8 4.97 3.35l.71-.71L11.03 8l-5.35 5.35-.71-.7z"></path>
    </svg>
  );
};

export default function FeedbacksButtonsGroups() {
  const [margin, setMargin] = useState(0);
  const groupRef = useRef();
  const parentRef = useRef();
  const displacement = 80;

  const [arrowState, setArrowState] = useState({
    left: false,
    right: true,
  });

  const groupBounding = useRef();
  const parentBounding = useRef();

  useEffect(() => {
    groupBounding.current = groupRef.current.getBoundingClientRect();
    parentBounding.current = parentRef.current.getBoundingClientRect();
  }, []);

  const handleScrollButton = (direction) => {
    const targetMargin = margin + displacement * direction;
    const { width } = groupBounding.current;
    const { width: parentWidth } = parentBounding.current;

    setMargin(targetMargin);
    setArrowState({
      left: targetMargin != 0,
      right: Math.abs(targetMargin) < width - parentWidth,
    });

    groupRef.current.style.left = `${targetMargin}px`;
  };

  return (
    <>
      <div
        className={`overflow-hidden transition-all relative`}
        ref={parentRef}
      >
        {arrowState.left && (
          <button
            className="absolute left-0 z-10 h-full w-[64px] bg-gradient-to-l from-transparent/10 to-[#0f0f0f] flex justify-start items-center"
            onClick={() => handleScrollButton(1)}
          >
            <div className="scale-[-1]">
              <Arrow />
            </div>
          </button>
        )}
        {arrowState.right && (
          <button
            className="absolute right-0 z-10 h-full w-[64px] bg-gradient-to-r from-transparent/10 to-[#0f0f0f] flex justify-end items-center"
            onClick={() => handleScrollButton(-1)}
          >
            <Arrow />
          </button>
        )}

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
