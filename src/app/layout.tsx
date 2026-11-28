import "./globals.css";
import type { Metadata } from "next";

import Headroom from "@/components/Headroom";
import Frame from "@/components/Frame";
import Modal from "@/components/Modal";
import Text from "@/components/Text";
import Link from "next/link";

import Icon, { faBars, faEnvelope, faLinkedin, faGithub, faReact } from "@/components/Icon";

export const metadata: Metadata = {
  metadataBase: new URL("https://ckoliber.dev"),
  title: "Hoomaan Nemati",
  description: "Personal website",
  icons: {
    icon: "/images/favicon.ico",
  },
  keywords: ["ckoliber", "Hoomaan", "Nemati", "blog", "personal", "portfolio", "Hoomaan Nemati", "computer science", "biology", "cloud"],
  openGraph: {
    type: "website",
    title: "Hoomaan Nemati",
    description: "Personal website",
  },
  twitter: {
    card: "summary",
    title: "Hoomaan Nemati",
    creator: "@ckoliber",
    description: "Personal website",
  },
};

const links = [
  ["Home", "/#home"],
  ["CV", "/cv"],
  ["Projects", "/projects"],
  ["Blog", "/blog"],
];

function Header() {
  return (
    <header className="w-full fixed z-10">
      <Headroom>
        <Frame size="small" type="underline" className="flex justify-start md:justify-end">
          <div className="block md:hidden">
            <Modal button={<Icon icon={faBars} size="2x" />} className="flex flex-col gap-y-2">
              {links.map(([title, href]) => (
                <Link key={title} href={href}>
                  <Frame as="button" size="small" type="corners" className="w-full p-4">
                    {title}
                  </Frame>
                </Link>
              ))}
            </Modal>
          </div>
          <div className="hidden md:block">
            {links.map(([title, href]) => (
              <Link key={title} href={href}>
                <Frame as="button" size="small" type="hftagon" className="m-2 px-4 py-2">
                  {title}
                </Frame>
              </Link>
            ))}
          </div>
        </Frame>
      </Headroom>
    </header>
  );
}

function Footer() {
  return (
    <footer
      className="flex flex-col justify-center text-center align-middle z-5"
      style={{
        width: "100%",
        height: "40vh",
        backgroundImage: "url(/images/footer.jpg)",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <span>
        <Link className="text-inherit m-4" href={`mailto:ckoliber@gmail.com`} target="_blank" rel="noreferrer">
          <Icon icon={faEnvelope} size="2x" />
        </Link>
        <Link className="text-inherit m-4" href={`https://www.linkedin.com/in/ckoliber/`} target="_blank" rel="noreferrer">
          <Icon icon={faLinkedin} size="2x" />
        </Link>
        <Link className="text-inherit m-4" href={`https://github.com/ckoliber`} target="_blank" rel="noreferrer">
          <Icon icon={faGithub} size="2x" />
        </Link>
      </span>
      <br />
      <Text manager="decipher">
        © Copyright 2024 •{" "}
        <Link href="https://github.com/ckoliber/ckoliber.github.io" target="_blank" rel="noreferrer">
          <Icon icon={faReact} />
        </Link>{" "}
        by Hoomaan
      </Text>
    </footer>
  );
}

export default function Layout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body dir="ltr">
        <Header />
        <main className="z-5">{props.children}</main>
        <Footer />
        <div id="modal" />
      </body>
    </html>
  );
}
