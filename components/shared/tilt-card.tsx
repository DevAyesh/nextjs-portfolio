import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTiltDeg?: number;
}

export function TiltCard({ children, className }: TiltCardProps) {
  return <div className={cn("h-full", className)}>{children}</div>;
}
