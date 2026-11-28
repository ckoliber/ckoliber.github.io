"use client";

import { useEffect, useRef, useState, type ElementType, type HTMLAttributes } from "react";

import { useAnimator } from "./Animator";

const LETTERS = "abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ>!·$%&/()=?¿≤|@#";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  manager?: "sequence" | "decipher";
}

// Animates a copy of the content over the hidden real content, so the layout stays fixed
function transition(root: HTMLElement, content: HTMLElement, entering: boolean, decipher: boolean, onComplete: () => void) {
  const clone = content.cloneNode(true) as HTMLElement;
  Object.assign(clone.style, {
    position: "absolute",
    inset: "0",
    visibility: "visible",
  });

  const nodes: Node[] = [];
  const walker = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const texts = nodes.map((node) => node.textContent ?? "");
  const length = texts.join("").length;
  const order = [...Array(length).keys()].sort(() => Math.random() - 0.5);

  const render = (progress: number) => {
    const count = Math.round(progress * length);
    const revealed = new Set(order.slice(0, count));

    let offset = 0;
    nodes.forEach((node, i) => {
      const text = texts[i];
      node.textContent = decipher
        ? text.replace(/./g, (char, j) => (char === " " || revealed.has(offset + j) ? char : LETTERS[Math.floor(Math.random() * LETTERS.length)]))
        : text.slice(0, Math.max(0, count - offset));
      offset += text.length;
    });
  };

  render(entering ? 0 : 1);
  root.appendChild(clone);

  // Linear 200ms animation of the progress
  const start = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const t = Math.min((now - start) / 200, 1);
    render(entering ? t : 1 - t);
    if (t < 1) frame = requestAnimationFrame(step);
    else {
      clone.remove();
      onComplete();
    }
  });

  return () => {
    cancelAnimationFrame(frame);
    clone.remove();
  };
}

export default function Component(props: TextProps) {
  const { as: Tag = "p", manager, className, children, ...rest } = props;
  const ref = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);
  const active = useAnimator(ref);
  const [visible, setVisible] = useState(false);
  const shown = useRef(false);

  useEffect(() => {
    if (!active && !shown.current) return;
    shown.current = active;
    setVisible(false);

    return transition(ref.current!, contentRef.current!, active, manager === "decipher", () => setVisible(active));
  }, [active, manager]);

  return (
    <Tag {...rest} ref={ref} className={`relative primary ${className ?? ""}`}>
      <span ref={contentRef} className="relative z-[1] inline-block" style={{ visibility: visible ? "visible" : "hidden" }}>
        {children}
      </span>
    </Tag>
  );
}
