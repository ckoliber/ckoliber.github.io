"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const root = () => document.documentElement;
const played: Record<string, number> = {};

function play(name: "click" | "open" | "close" | "content" | "type") {
  // Many elements react at once, play a single sound for them
  if (root().hasAttribute("data-muted") || Date.now() - (played[name] ?? 0) < 100) return;
  played[name] = Date.now();

  const audio = new Audio(`/sounds/${name}.webm`);
  audio.volume = 0.6;
  audio.play().catch(() => {});
}

// Sound effects and their toggle. Muting sets data-muted on <html>, CSS shows the on/off label from it.
export default function Component() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      root().toggleAttribute("data-muted", localStorage.getItem("sounds") === "off");
    } catch {}

    const onClick = (e: MouseEvent) => (e.target as Element).closest("a, button") && play("click");
    const onToggle = (e: Event) => play((e as ToggleEvent).newState === "open" ? "open" : "close");
    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);

  // Per page: a sound as each panel or heading scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        play(target.matches(".hud") ? "content" : "type");
      }
    });
    document.querySelectorAll("main .hud, main :is(h1, h2)").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <button
      className="btn btn-ghost btn-xs text-base-content/70"
      onClick={() => {
        const muted = root().toggleAttribute("data-muted");
        try {
          localStorage.setItem("sounds", muted ? "off" : "on");
        } catch {}
      }}
    >
      SFX <span className="text-primary in-data-muted:hidden">on</span>
      <span className="not-in-data-muted:hidden">off</span>
    </button>
  );
}
