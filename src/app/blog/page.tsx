import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Link from "next/link";

import { generateStaticParams } from "./[id]/page";
import { meta } from "../site";

export const metadata = meta("Blog", "Articles by Hoomaan Nemati on DevOps, infrastructure and software engineering.", "/blog/");

export default async function Page() {
  const posts = await generateStaticParams();

  return (
    <>
      <Hero nav="/blog/" image="/images/break_projects.webp" height="50svh">
        <h1>Blog</h1>
      </Hero>
      <section className="mx-auto max-w-screen-xl px-4 py-8">
        {posts.map(({ id, frontmatter }) => (
          <Link key={id} href={`/blog/${id}/`} className="block hover:text-inherit">
            <Card logo={frontmatter.logo as string} date={frontmatter.date as string} title={frontmatter.title as string}>
              <p className="line-clamp-3 text-base-content/80">{frontmatter.description as string}</p>
            </Card>
          </Link>
        ))}
      </section>
    </>
  );
}
