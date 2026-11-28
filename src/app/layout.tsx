import "./globals.css";
import type { Metadata } from "next";
import { Geist_Mono, Orbitron, Rajdhani } from "next/font/google";

import Header from "@/components/Header";
import Link from "next/link";

import Icon, { socials } from "@/components/Icon";
import { meta, site } from "./site";

const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });
const rajdhani = Rajdhani({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-rajdhani" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const description = "Senior DevOps Engineer. Architecting scalable & automated infrastructure with Kubernetes, Terraform and Ansible.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...meta(site.name, description, "/"),
  title: { default: `${site.name} | Senior DevOps Engineer`, template: `%s | ${site.name}` },
  icons: {
    icon: "/images/favicon.ico",
  },
  keywords: ["ckoliber", "Hoomaan", "Nemati", "blog", "personal", "portfolio", "Hoomaan Nemati", "computer science", "biology", "cloud"],
};

function Footer() {
  return (
    <footer className="border-t border-primary/30 bg-base-200/50">
      <div className="footer mx-auto max-w-screen-xl items-center p-6 font-mono text-xs uppercase tracking-widest text-base-content/60 sm:footer-horizontal">
        <span>© {new Date().getFullYear()} Hoomaan Nemati</span>
        <nav className="grid-flow-col gap-6 sm:place-self-center">
          {socials.map(([title, href, icon]) => (
            <Link key={title} href={href} target="_blank" rel="noreferrer" aria-label={title}>
              <Icon icon={icon} className="text-xl" />
            </Link>
          ))}
        </nav>
        <Link href="https://github.com/ckoliber/ckoliber.github.io" target="_blank" rel="noreferrer" className="sm:justify-self-end">
          Source
        </Link>
      </div>
    </footer>
  );
}

export default function Layout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${rajdhani.variable} ${geistMono.variable}`}>
      <body>
        <Header />
        <main>{props.children}</main>
        <Footer />
      </body>
    </html>
  );
}
