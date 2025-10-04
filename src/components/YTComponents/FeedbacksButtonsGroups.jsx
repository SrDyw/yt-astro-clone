import { feedbacks } from "@/config/feedbacks";
import React from "react";

export default function FeedbacksButtonsGroups() {
  return (
    <div className="flex gap-3 overflow-x-hidden">
      {feedbacks.map((feed) => (
        <button className="bg-[#272727] rounded-lg px-4 py-2 text-xs text-nowrap">{feed}</button>
      ))}
    </div>
  );
}
