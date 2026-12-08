"use client";

import { useCallback, useRef, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
}

export function TiltCard({
  children,
  className,
  maxTiltDeg = 3.5,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (
        prefersReduced ||
        event.pointerType !== "mouse" ||
        (typeof window !== "undefined" && window.innerWidth < 1024)
      ) {
        return;
      }

      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
      const yRatio = (event.clientY - rect.top) / rect.height - 0.5;

      const rotateX = (-yRatio * maxTiltDeg * 2).toFixed(2);
      const rotateY = (xRatio * maxTiltDeg * 2).toFixed(2);

      el.style.transform = `perspective(960px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -2px, 0)`;
    },
    [maxTiltDeg, prefersReduced]
  );

  const handlePointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "h-full transition-transform duration-300 ease-out will-change-transform motion-reduce:transform-none motion-reduce:transition-none",
        className
      )}
    >
      {children}
    </div>
  );
}
