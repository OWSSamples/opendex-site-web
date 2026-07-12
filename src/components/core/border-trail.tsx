"use client"

import type { MotionValue } from "framer-motion"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion"
import type { MouseEvent, PropsWithChildren } from "react"

export function BorderTrail({
  children,
  className,
  ...props
}: PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  return (
    <div
      className="group relative w-full"
      onMouseMove={handleMouseMove}
      {...props}
    >
      <div className="relative rounded-xl border border-white/10 bg-black p-8 sm:p-12">
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
						radial-gradient(
							350px circle at ${mouseX}px ${mouseY}px,
							rgba(14, 165, 233, 0.15),
							transparent 80%
						)
					`,
          }}
        />
        {children}
      </div>
    </div>
  )
}