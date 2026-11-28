import Hero from "@/components/Hero";
import Link from "next/link";

export default function Page() {
  return (
    <Hero image="/images/hero.webp">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{"// Error 404"}</span>
      <h1>Page Not Found</h1>
      <Link href="/" className="btn btn-primary">
        Go Home
      </Link>
    </Hero>
  );
}
