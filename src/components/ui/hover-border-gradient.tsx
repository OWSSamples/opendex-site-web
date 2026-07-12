"use client";
import type { PropsWithChildren, ElementType } from "react";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type HoverBorderGradientProps<T extends ElementType = "button"> =
  PropsWithChildren<{
    as?: T;
    containerClassName?: string;
    className?: string;
    duration?: number;
    clockwise?: boolean;
  }> &
  Omit<React.ComponentPropsWithoutRef<T>, "className">;

export function HoverBorderGradient<T extends ElementType = "button">({
  children,
  as,
  containerClassName,
  className,
  duration = 1,
  clockwise = true,
  ...props
}: HoverBorderGradientProps<T>) {
  const [isHovered, setIsHovered] = useState(false);
  const Component = as || "button";

  return (
    <Component
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative flex h-12 w-auto items-center justify-center overflow-hidden rounded-full bg-transparent p-[1px] text-base",
        containerClassName
      )}
      {...props}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute inset-0"
            initial={{ rotate: 0 }}
            animate={{
              rotate: clockwise ? 360 : -360,
              transition: {
                duration,
                ease: "linear",
                repeat: Infinity,
              },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.5, ease: "easeOut" },
            }}
            style={{
              background:
                "conic-gradient(from 90deg at 50% 50%, #E2CBFF 0%, #393BB2 50%, #E2CBFF 100%)",
            }}
          />
        )}
      </AnimatePresence>
      <span
        className={cn(
          "relative z-10 inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-white px-4 py-2 text-sm text-black backdrop-blur-3xl dark:bg-black dark:text-white",
          className
        )}
      >
        {children}
      </span>
    </Component>
  );
}
