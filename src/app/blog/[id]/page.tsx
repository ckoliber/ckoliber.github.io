import { compileMDX } from "next-mdx-remote/rsc";

import Hero from "@/components/Hero";
import Link from "next/link";

import fs from "fs";
import { meta } from "../../site";

export async function generateStaticParams() {
  const posts = fs.readdirSync("./src/posts").sort().reverse();

  let result = [];
  for (const post of posts) {
    const { frontmatter } = await compileMDX({
      source: fs.readFileSync(`./src/posts/${post}`),
      options: {
        parseFrontmatter: true,
      },
    });
    result.push({
      id: post.replace(".mdx", ""),
      frontmatter: frontmatter,
    });
  }

  return result;
}

export async function generateMetadata(props: any) {
  const { id } = await props.params;
  const post = (await generateStaticParams()).find((post) => post.id === id)!;
  return meta(post.frontmatter.title as string, post.frontmatter.description as string, `/blog/${id}/`);
}

export default async function Page(props: any) {
  const { id } = await props.params;
  const { content, frontmatter } = await compileMDX({
    source: fs.readFileSync(`./src/posts/${id}.mdx`),
    options: {
      parseFrontmatter: true,
    },
    components: {
      a: (props: any) => <Link {...props} />,
    },
  });

  return (
    <>
      <Hero nav="/blog/" image={frontmatter.logo as string} height="50svh">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{frontmatter.date as string}</span>
        <h1>{frontmatter.title as string}</h1>
      </Hero>
      <article className="prose mx-auto max-w-3xl px-4 py-12">{content}</article>
    </>
  );
}
