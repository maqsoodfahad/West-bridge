"use client";

import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let gsapRegistered = false;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!gsapRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      gsapRegistered = true;
    }
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
