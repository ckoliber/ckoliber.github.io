"use client";

import { useEffect, useRef, useState } from "react";

// Hides the children when scrolling down and shows them when scrolling up
export default function Component(props: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 5) return;
      setHidden(y > last && y > ref.current!.offsetHeight);
      last = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={ref} className={`transition-transform duration-200 ease-in-out ${hidden ? "-translate-y-full" : ""}`}>
      {props.children}
    </div>
  );
}
