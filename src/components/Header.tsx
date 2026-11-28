import Link from "next/link";

import Effects from "./Effects";

const links = [
  ["Home", "/"],
  ["CV", "/cv/"],
  ["Projects", "/projects/"],
  ["Blog", "/blog/"],
];

export default function Component() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-primary/30 bg-base-100/95">
      <nav className="navbar mx-auto max-w-screen-xl px-4">
        <Link href="/" className="navbar-start hidden font-display text-sm font-bold tracking-widest text-primary glow-text sm:flex">
          CKOLIBER
        </Link>
        <div className="navbar-end w-full sm:w-1/2">
          {/* The current page link is highlighted in CSS (globals.css, data-nav) */}
          <div className="flex font-mono text-xs uppercase tracking-widest">
            {links.map(([title, href]) => (
              <Link key={href} href={href} className="border-b-2 border-transparent px-2 py-1 text-base-content/70 hover:text-primary sm:px-3">
                {title}
              </Link>
            ))}
          </div>
          <Effects />
        </div>
      </nav>
    </header>
  );
}
