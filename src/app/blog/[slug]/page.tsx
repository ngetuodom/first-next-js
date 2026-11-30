import { notFound } from "next/navigation";
import { posts } from "@/data/posts";

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article style={{ padding: "1rem 2rem" }}>
     <h1>{post.title}</h1>
     <p>{post.content}</p>
    </article>
  );
}