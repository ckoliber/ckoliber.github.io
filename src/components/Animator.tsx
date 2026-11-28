"use client";

import { createContext, useContext, useEffect, useRef, useState, type RefObject } from "react";

const sounds = {
  click: "/sounds/click.webm",
  assemble: "/sounds/assemble.webm",
};
const played: Record<string, number> = {};

export function play(name: keyof typeof sounds) {
  // Many elements enter at once, play a single sound for them
  if (Date.now() - (played[name] ?? 0) < 100) return;
  played[name] = Date.now();

  const audio = new Audio(sounds[name]);
  audio.volume = 0.9;
  audio.play().catch(() => {});
}

const Context = createContext(true);

// Active when the parent animator is active and the element has been scrolled into view
export function useAnimator(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setInView(true);
      observer.disconnect();
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, [ref]);

  const active = useContext(Context) && inView;
  const wasActive = useRef(false);

  useEffect(() => {
    if (active) play("click");
    else if (wasActive.current) play("assemble");
    wasActive.current = active;
  }, [active]);

  return active;
}

export default function Component(props: { active: boolean; children: React.ReactNode }) {
  const parent = useContext(Context);

  return <Context.Provider value={parent && props.active}>{props.children}</Context.Provider>;
}
