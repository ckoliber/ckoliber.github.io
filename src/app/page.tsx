import Hero from "@/components/Hero";
import Image from "next/image";
import Link from "next/link";

import Icon, { faEnvelope, faLinkedin, socials } from "@/components/Icon";
import { site } from "./site";

export const metadata = { alternates: { canonical: "/" } };

// Structured data, so search engines know who the site is about and link the profiles
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Senior DevOps Engineer",
  sameAs: socials.filter(([, href]) => href.startsWith("https")).map(([, href]) => href),
};

const stack = ["Kubernetes", "Terraform", "Ansible", "Docker", "GitLab CI", "Argo CD", "Grafana", "Prometheus", "Loki", "AWS", "GCP", "Hetzner"];

function Home() {
  return (
    <Hero id="home" nav="/" image="/images/hero.webp">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{"// System online"}</span>
      <h1>Hoomaan Nemati</h1>
      <p className="cursor font-mono text-sm text-base-content/80 md:text-base">
        Senior DevOps Engineer. Architecting Scalable &amp; Automated Infrastructure.
      </p>
      <span className="flex gap-6">
        {socials.map(([title, href, icon]) => (
          <Link key={title} href={href} target="_blank" rel="noreferrer" aria-label={title}>
            <Icon icon={icon} className="text-[2em]" />
          </Link>
        ))}
      </span>
      <span className="flex flex-wrap justify-center gap-4">
        <Link href="/cv/" className="btn btn-primary">
          View CV
        </Link>
        <Link href="/projects/" className="btn btn-outline btn-primary">
          Projects
        </Link>
      </span>
    </Hero>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto grid max-w-screen-xl gap-8 px-4 py-16 md:grid-cols-3">
      <div data-label="About" className="hud space-y-4 p-6 md:col-span-3">
        <p>
          I am a <b>Senior DevOps Engineer</b> with over five years of experience in CI/CD, Dockerization, and Infrastructure as Code. My passion is
          to build scalable, reliable systems and drive efficiency through automation. I&apos;ve successfully optimized deployments for systems
          handling millions of daily transactions and managed multi-cloud infrastructure using <b>Kubernetes</b>, <b>Terraform</b>, and <b>Ansible</b>
          . I have successfully built and managed scalable clusters, improved build and deployment speeds, and ensured high availability. My work has
          also included standardizing CI/CD templates across 50+ repositories to unify deployment processes and building centralized monitoring with{" "}
          <b>Grafana</b>, <b>Prometheus</b>, and <b>Loki</b>.
        </p>
        <p>
          While my core focus is on DevOps, I have a strong foundation in AI and am exploring MLOps, particularly in automating model training and
          inference. I am eager to apply my skills to innovative projects and collaborate with others who share my vision for leveraging technology to
          create a positive impact.
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          {stack.map((name) => (
            <span key={name} className="badge badge-outline badge-primary badge-sm font-mono uppercase tracking-widest">
              {name}
            </span>
          ))}
        </div>
      </div>

      <figure className="hud p-2">
        <Image alt="Hoomaan Nemati" src="/images/personal.webp" width={1000} height={1000} />
      </figure>

      <div data-label="Profile" className="hud grid gap-6 p-6 sm:grid-cols-2 md:col-span-2">
        <div>
          <h3>Interests</h3>
          <ul className="mt-2">
            <li>High Performance Computing and Parallel Processing</li>
            <li>DevOps and MLOps and Infrastructure as Code</li>
            <li>Machine Learning and Deep Learning</li>
            <li>Human Computer Interaction</li>
          </ul>
        </div>
        <div>
          <h3>Languages</h3>
          <ul className="mt-2">
            <li>
              <b>Persian:</b> Native
            </li>
            <li>
              <b>English:</b> Full professional proficiency
            </li>
            <li>
              <b>Deutsch:</b> Elementary proficiency
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3>Contact Me</h3>
            <Link className="mt-2 flex items-center gap-2" href="https://www.linkedin.com/in/ckoliber/" target="_blank" rel="noreferrer">
              <Icon icon={faLinkedin} /> Hoomaan Nemati
            </Link>
            <Link className="flex items-center gap-2" href="mailto:ckoliber@gmail.com" target="_blank" rel="noreferrer">
              <Icon icon={faEnvelope} /> ckoliber@gmail.com
            </Link>
          </div>
          <Link href="/assets/Hoomaan_Nemati_CV_en.pdf" target="_blank" className="btn btn-outline btn-primary self-start">
            Download CV
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Home />
      <About />
    </>
  );
}
