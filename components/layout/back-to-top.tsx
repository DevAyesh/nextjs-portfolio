"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";

export function BackToTop() {
  const [scrolledPast, setScrolledPast] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolledPast(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setFooterVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (!scrolledPast || footerVisible) return null;

  return (
    <div className="fixed right-6 bottom-6 z-40 sm:right-8 sm:bottom-8 print:hidden">
      <Button
        type="button"
        variant="secondary"
        size="icon"
        aria-label="Back to top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: prefersReduced ? "auto" : "smooth",
          })
        }
        className="size-10 border-border-strong bg-card text-muted-foreground hover:bg-surface-hover hover:text-foreground"
      >
        <Icon name="arrow-up" size={16} />
      </Button>
    </div>
  );
}
