"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";

interface TypewriterTextProps {
  texts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  delayAfterType?: number;
  delayAfterDelete?: number;
  loop?: boolean;
  className?: string;
}

export default function TypewriterText({
  texts,
  typingSpeed = 100, // Slower for smooth effect
  deletingSpeed = 60, // Balanced with typing
  delayAfterType = 2000,
  delayAfterDelete = 1200,
  loop = true,
  className = "",
}: TypewriterTextProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const typeText = useCallback(() => {
    const fullText = texts[currentTextIndex];

    if (currentText.length < fullText.length) {
      setCurrentText(fullText.substring(0, currentText.length + 1));
      timeoutRef.current = setTimeout(typeText, typingSpeed);
    } else {
      setIsTyping(false);
      setIsPaused(true);
      timeoutRef.current = setTimeout(() => setIsPaused(false), delayAfterType);
    }
  }, [currentText, currentTextIndex, texts, typingSpeed, delayAfterType]);

  const deleteText = useCallback(() => {
    if (currentText.length > 0) {
      setCurrentText(currentText.substring(0, currentText.length - 1));
      timeoutRef.current = setTimeout(deleteText, deletingSpeed);
    } else {
      setIsTyping(true);
      setIsPaused(true);
      timeoutRef.current = setTimeout(() => {
        setIsPaused(false);
        setCurrentTextIndex((prevIndex) =>
          loop || prevIndex < texts.length - 1 ? (prevIndex + 1) % texts.length : prevIndex
        );
      }, delayAfterDelete);
    }
  }, [currentText, deletingSpeed, delayAfterDelete, loop, texts.length]);

  useEffect(() => {
    if (!isPaused) {
      timeoutRef.current = isTyping ? setTimeout(typeText, typingSpeed) : setTimeout(deleteText, deletingSpeed);
    }
    return () => timeoutRef.current && clearTimeout(timeoutRef.current);
  }, [isPaused, isTyping, typeText, deleteText, typingSpeed, deletingSpeed]);

  return (
    <div className={className}>
      <motion.span key={currentText} initial={{ opacity: 0.8 }} animate={{ opacity: 1 }} className="inline-block">
        {currentText}
      </motion.span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.2 }}
        className="inline-block w-[3px] h-[1em] bg-amber-500 ml-1 align-middle"
      />
    </div>
  );
}
