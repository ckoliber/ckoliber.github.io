"use client";

import { useEffect, useId, useRef, useState, type ElementType, type HTMLAttributes } from "react";

import { play, useAnimator } from "./Animator";

type Point = [number, number];
type Size = "small" | "medium" | "large";
type Type = "kranox" | "hftagon" | "corners" | "underline";
export interface FrameProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  illuminator?: number;
  type?: Type;
  size?: Size;
}

interface Shape {
  strokeWidth: number;
  clip?: string;
  paths: (w: number, h: number) => { bg: Point[]; lines: Point[][] };
}

const octagonClip = (ss: number, corners: boolean[]) => {
  const [lt, rt, rb, lb] = corners;
  return `polygon(${[
    ...(lt ? [`0 ${ss}px`, `${ss}px 0`] : ["0 0"]),
    ...(rt ? [`calc(100% - ${ss}px) 0`, `100% ${ss}px`] : ["100% 0"]),
    ...(rb ? [`100% calc(100% - ${ss}px)`, `calc(100% - ${ss}px) 100%`] : ["100% 100%"]),
    ...(lb ? [`${ss}px 100%`, `0 calc(100% - ${ss}px)`] : ["0 100%"]),
  ].join(", ")})`;
};

const kranoxClip = (ss: number) => {
  // Clip uses the default stroke and line lengths, not the frame's ones
  const so = 0.5;
  const sll = 16;
  const lll = 64;
  const points = [
    [so + ss * 2, -so],
    [so + ss, -(so + ss)],
    [so + ss, so + lll + ss * 3 + sll],
    [so, so + lll + ss * 2 + sll],
    [so, so + ss * 2 + sll],
    [so + ss, so + sll + ss],
    [so + ss, so + ss],
    [so + ss * 2, so],
    [-(so + ss * 2), so],
    [-(so + ss), so + ss],
    [-(so + ss), -(so + ss * 3 + sll + lll)],
    [-so, -(so + ss * 2 + sll + lll)],
    [-so, -(so + ss * 2 + sll)],
    [-(so + ss), -(so + ss + sll)],
    [-(so + ss), -(so + ss)],
    [-(so + ss * 2), -so],
  ];
  // Negative values are offsets from the far edge
  const css = (v: number) => (v < 0 ? `calc(100% - ${-v}px)` : `${v}px`);
  return `polygon(${points.map(([x, y]) => `${css(x)} ${css(y)}`).join(", ")})`;
};

const shapes: Record<Type, (s: number) => Shape> = {
  kranox: (s) => {
    const ss = [16, 32, 64][s];
    const sw = [2, 3, 4][s];
    const sll = [16, 32, 64][s];
    const lll = [64, 128, 256][s];
    const so = sw / 2;

    return {
      strokeWidth: sw,
      clip: kranoxClip(ss),
      paths: (w, h) => {
        const left: Point[] = [
          [so + ss * 2, h - so],
          [so + ss, h - so - ss],
          [so + ss, so + lll + ss * 3 + sll],
          [so, so + lll + ss * 2 + sll],
          [so, so + ss * 2 + sll],
          [so + ss, so + sll + ss],
          [so + ss, so + ss],
          [so + ss * 2, so],
          [w - so - ss * 2, so],
        ];
        const right: Point[] = [
          [w - so - ss * 2, so],
          [w - so - ss, so + ss],
          [w - so - ss, h - so - ss * 3 - sll - lll],
          [w - so, h - so - ss * 2 - sll - lll],
          [w - so, h - so - ss * 2 - sll],
          [w - so - ss, h - so - ss - sll],
          [w - so - ss, h - so - ss],
          [w - so - ss * 2, h - so],
          [so + ss * 2, h - so],
        ];
        return { bg: [...left, ...right], lines: [left, right] };
      },
    };
  },

  // Octagon without the left-bottom and right-top corners
  hftagon: (s) => {
    const ss = [16, 32, 64][s];
    const sw = [2, 3, 4][s];
    const so = sw / 2;

    return {
      strokeWidth: sw,
      clip: octagonClip(ss, [true, false, true, false]),
      paths: (w, h) => {
        const leftTop: Point[] = [
          [ss + so, so],
          [so, ss + so],
        ];
        const leftBottom: Point[] = [[so, h - so]];
        const rightBottom: Point[] = [
          [w - ss - so, h - so],
          [w - so, h - ss - so],
        ];
        const rightTop: Point[] = [[w - so, so]];
        const first = [...leftTop, ...leftBottom, rightBottom[0]];
        const second = [...rightBottom, ...rightTop, leftTop[0]];
        return { bg: [...first, ...second], lines: [first, second] };
      },
    };
  },

  corners: (s) => {
    const cw = [2, 3, 4][s];
    const cl = [16, 32, 64][s];
    const co = cw / 2;

    return {
      strokeWidth: cw,
      paths: (w, h) => ({
        bg: [
          [cw, cw],
          [cw, h - cw],
          [w - cw, h - cw],
          [w - cw, cw],
        ],
        lines: [
          [
            [co, co],
            [co, cl],
          ],
          [
            [co, co],
            [cl, co],
          ],
          [
            [w - co, co],
            [w - cl, co],
          ],
          [
            [w - co, co],
            [w - co, cl],
          ],
          [
            [w - co, h - co],
            [w - cl, h - co],
          ],
          [
            [w - co, h - co],
            [w - co, h - cl],
          ],
          [
            [co, h - co],
            [co, h - cl],
          ],
          [
            [co, h - co],
            [cl, h - co],
          ],
        ],
      }),
    };
  },

  underline: (s) => {
    const ss = [16, 32, 64][s];
    const sw = [2, 3, 4][s];
    const so = sw / 2;

    return {
      strokeWidth: sw,
      clip: octagonClip(ss, [false, false, true, false]),
      paths: (w, h) => ({
        bg: [
          [0, 0],
          [0, h],
          [w - ss, h],
          [w, h - ss],
          [w, 0],
        ],
        lines: [
          [
            [so, h - so],
            [w - ss, h - so],
            [w - so, h - ss + so],
          ],
        ],
      }),
    };
  },
};

const toPath = (points: Point[]) => points.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x},${y}`).join(" ");

// Glow that follows the mouse
function Illuminator(props: { size: number }) {
  const ref = useRef<SVGCircleElement>(null);
  const id = useId().replace(/[^\w-]/g, "");

  useEffect(() => {
    const circle = ref.current!;
    const svg = circle.ownerSVGElement!;

    const onMove = (event: MouseEvent) => {
      const bounds = svg.getBoundingClientRect();
      circle.setAttribute("cx", String(event.clientX - bounds.left));
      circle.setAttribute("cy", String(event.clientY - bounds.top));
      circle.style.opacity = "1";
    };
    const onHide = () => {
      circle.style.opacity = "0";
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onHide);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onHide);
    };
  }, []);

  return (
    <g className="pointer-events-none">
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor="hsl(0 0% 50% / 5%)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <circle ref={ref} r={props.size / 2} fill={`url(#${id})`} style={{ opacity: 0, transition: "opacity 200ms ease-out" }} />
    </g>
  );
}

function FrameSVG(props: { shape: Shape; active: boolean; illuminator?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const [[w, h], setSize] = useState([0, 0]);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSize([entry.contentRect.width, entry.contentRect.height]));
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  const { bg, lines } = props.shape.paths(w, h);
  const opacity = props.active ? 1 : 0;

  // Lines are drawn in by animating the dash offset (see frame-line in globals.css)
  return (
    <svg ref={ref} role="presentation" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 block w-full h-full" style={{ zIndex: -1 }}>
      <path className="frame-bg" d={toPath(bg)} fill="currentColor" style={{ opacity }} />
      {lines.map((line, i) => (
        <path
          key={i}
          className="frame-line"
          d={toPath(line)}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={props.shape.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={1}
          style={{ opacity, strokeDashoffset: 1 - opacity }}
        />
      ))}
      {props.illuminator && <Illuminator size={props.illuminator} />}
    </svg>
  );
}

export default function Component(props: FrameProps) {
  const { as: Tag = "div", illuminator, type, size, className, style, onClick, children, ...rest } = props;
  const ref = useRef<HTMLElement>(null);
  const active = useAnimator(ref);
  const shape = type && shapes[type](["small", "medium", "large"].indexOf(size ?? "small"));

  return (
    <Tag
      {...rest}
      ref={ref}
      style={{ ...style, clipPath: shape?.clip }}
      className={`relative primary ${className ?? ""}`}
      onClick={
        Tag === "button"
          ? (event: React.MouseEvent<HTMLElement>) => {
              play("click");
              onClick?.(event);
            }
          : undefined
      }
    >
      {/* Void elements like <hr> must not get children */}
      {children && (
        <>
          {shape && <FrameSVG shape={shape} active={active} illuminator={illuminator} />}
          {children}
        </>
      )}
    </Tag>
  );
}
