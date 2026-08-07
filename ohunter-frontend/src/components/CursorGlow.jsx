import { useEffect, useRef, useState } from "react";

const MOTION_EPSILON = 0.15;

function isFinePointer() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }

  return window.matchMedia("(pointer: fine)").matches;
}

export default function CursorGlow() {
  const glowRef = useRef(null);
  const ringRef = useRef(null);
  const coreRef = useRef(null);
  const frameRef = useRef(0);
  const currentRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const animatingRef = useRef(false);
  const [finePointer, setFinePointer] = useState(isFinePointer);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(pointer: fine)");

    function handleChange(event) {
      setFinePointer(event.matches);
    }

    setFinePointer(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  useEffect(() => {
    if (!finePointer || typeof window === "undefined") {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
      animatingRef.current = false;
      return undefined;
    }

    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2;
    currentRef.current = { x: startX, y: startY };
    targetRef.current = { x: startX, y: startY };

    function render(x, y) {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
    }

    function step() {
      const current = currentRef.current;
      const target = targetRef.current;
      const nextX = current.x + (target.x - current.x) * 0.15;
      const nextY = current.y + (target.y - current.y) * 0.15;

      currentRef.current = { x: nextX, y: nextY };
      render(nextX, nextY);

      const isSettled =
        Math.abs(target.x - nextX) < MOTION_EPSILON &&
        Math.abs(target.y - nextY) < MOTION_EPSILON;

      if (isSettled) {
        animatingRef.current = false;
        frameRef.current = 0;
        render(target.x, target.y);
        currentRef.current = { x: target.x, y: target.y };
        return;
      }

      frameRef.current = window.requestAnimationFrame(step);
    }

    function scheduleAnimation() {
      if (animatingRef.current) return;
      animatingRef.current = true;
      frameRef.current = window.requestAnimationFrame(step);
    }

    function handlePointerMove(event) {
      targetRef.current = { x: event.clientX, y: event.clientY };
      scheduleAnimation();
    }

    render(startX, startY);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
      animatingRef.current = false;
    };
  }, [finePointer]);

  return (
    <div className={`app-cursor-glow-shell${finePointer ? " is-desktop" : " is-mobile"}`} aria-hidden="true">
      <div className="app-cursor-glow app-cursor-glow-ambient" />
      <div ref={glowRef} className="app-cursor-glow app-cursor-glow-main" />
      <div ref={ringRef} className="app-cursor-glow app-cursor-glow-ring" />
      <div ref={coreRef} className="app-cursor-glow app-cursor-glow-core" />
    </div>
  );
}
