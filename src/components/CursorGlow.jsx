import React, { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    // Skip on touch devices where there is no real cursor.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const el = glowRef.current;
    let x = 0,
      y = 0;

    function handleMove(e) {
      x = e.clientX;
      y = e.clientY;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    }

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return <div ref={glowRef} className="cursor-glow hidden md:block" />;
}
