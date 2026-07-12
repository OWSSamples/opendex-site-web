"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

export const Terminal = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full max-w-lg mx-auto bg-gray-800 rounded-lg shadow-2xl overflow-hidden">
      <div className="flex items-center p-3 bg-gray-700">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
      </div>
      <div className="p-4 font-mono text-white text-sm min-h-[300px]">
        {children}
      </div>
    </div>
  );
};

export const TypingAnimation = ({
  text,
  children,
  delay = 0,
  className,
}: {
  text?: string;
  children?: React.ReactNode;
  delay?: number;
  className?: string;
}) => {
  const content = text || (typeof children === "string" ? children : "");
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const displayText = useTransform(rounded, (latest) =>
    content.slice(0, latest)
  );

  useEffect(() => {
    const controls = animate(count, content.length, {
      type: "tween",
      delay: delay / 1000,
      duration: content.length * 0.05,
      ease: "linear",
    });
    return controls.stop;
  }, [content.length, count, delay]);

  return (
    <div className={cn("whitespace-pre-wrap", className)}>
      <motion.span>{displayText}</motion.span>
      <motion.span
        className="inline-block w-2 h-4 bg-green-500"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8, delay: delay / 1000 }}
      />
    </div>
  );
};

export const AnimatedSpan = ({
  children,
  delay,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  className?: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay / 1000 }}
      className={cn("mt-2", className)}
    >
      {children}
    </motion.div>
  );
};
