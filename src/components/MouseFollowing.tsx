"use client";

interface EyeProps {
  mouseX: number;
  mouseY: number;
  selfRef: React.RefObject<HTMLDivElement | null>;
  otherRef: React.RefObject<HTMLDivElement | null>;
}

function Eye({ mouseX, mouseY, selfRef, otherRef }: EyeProps) {
  const pupilRef = useRef<HTMLDivElement>(null);

  const [center, setCenter] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const updateCenter = () => {
      if (!selfRef.current) return;

      const rect = selfRef.current.getBoundingClientRect();

      setCenter({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    };

    updateCenter();

    window.addEventListener("resize", updateCenter);

    return () => {
      window.removeEventListener("resize", updateCenter);
    };
  }, [selfRef]);

  useEffect(() => {
    const dx = mouseX - center.x;
    const dy = mouseY - center.y;

    const angle = Math.atan2(dy, dx);

    const maxMove = 18;

    const x = Math.cos(angle) * maxMove;
    const y = Math.sin(angle) * maxMove;

    if (pupilRef.current) {
      pupilRef.current.style.transform = `translate(${x}px, ${y}px)`;
    }
  }, [mouseX, mouseY, center]);

  return (
    <div
      ref={selfRef}
      className="
        relative
        w-28
        h-28
        rounded-full
        bg-white
        border-[6px]
        border-slate-900
        flex
        items-center
        justify-center
        shadow-xl
      "
    >
      <div
        ref={pupilRef}
        className="
          w-10
          h-10
          rounded-full
          bg-slate-900
          absolute
          transition-transform
          duration-75
        "
      >
        <div
          className="
            absolute
            top-2
            left-2
            w-3
            h-3
            rounded-full
            bg-white
          "
        />
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";

export function MouseFollowingEyes() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const eye1Ref = useRef<HTMLDivElement>(null);
  const eye2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMove);

    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return (
    <div className="flex gap-6">
      <Eye
        mouseX={mousePos.x}
        mouseY={mousePos.y}
        selfRef={eye1Ref}
        otherRef={eye2Ref}
      />

      <Eye
        mouseX={mousePos.x}
        mouseY={mousePos.y}
        selfRef={eye2Ref}
        otherRef={eye1Ref}
      />
    </div>
  );
}
