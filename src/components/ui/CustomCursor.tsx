import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const xTo = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3" });
    const rxTo = gsap.quickTo(ring, "x", { duration: 0.4, ease: "power3" });
    const ryTo = gsap.quickTo(ring, "y", { duration: 0.4, ease: "power3" });
    const move = (e: MouseEvent) => {
      xTo(e.clientX); yTo(e.clientY);
      rxTo(e.clientX); ryTo(e.clientY);
    };
    const grow = () => gsap.to(ring, { scale: 1.5, duration: 0.25 });
    const shrink = () => gsap.to(ring, { scale: 1, duration: 0.25 });
    window.addEventListener("mousemove", move);
    document.querySelectorAll("a,button,[role=button]").forEach((el) => {
      el.addEventListener("mouseenter", grow);
      el.addEventListener("mouseleave", shrink);
    });
    const obs = new MutationObserver(() => {
      document.querySelectorAll("a,button,[role=button]").forEach((el) => {
        el.removeEventListener("mouseenter", grow);
        el.removeEventListener("mouseleave", shrink);
        el.addEventListener("mouseenter", grow);
        el.addEventListener("mouseleave", shrink);
      });
    });
    obs.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("mousemove", move);
      obs.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="hidden md:block pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#6C63FF] mix-blend-difference" />
      <div ref={dotRef} className="hidden md:block pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#00F5A0]" />
    </>
  );
}
