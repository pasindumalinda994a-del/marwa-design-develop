"use client";

import { useState } from "react";
import Arrow from "./Arrow";

interface FAQCardProps {
  question: string;
  answer: string;
}

export default function FAQCard({ question, answer }: FAQCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-50 rounded-2xl p-4 md:p-5 transition-all duration-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 text-left"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Collapse answer" : "Expand answer"}
      >
        <span className="font-medium text-base md:text-lg flex-1">
          {question}
        </span>
        <Arrow
          direction={isOpen ? "down" : "up-right"}
          className="text-black transition-transform duration-200 shrink-0"
        />
      </button>
      {isOpen && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-gray-700 text-sm md:text-base leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
