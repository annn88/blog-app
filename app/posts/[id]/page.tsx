import { getPosts } from "@/lib/api";
import { notFound } from "next/navigation";

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const posts = await getPosts();

  const post = posts.find((p: any) => p.id === id);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-5xl font-bold mb-4">
        {post.title}
      </h1>

      <p className="text-gray-600 mb-6">
        By {post.author}
      </p>

      <img
        src={post.image}
        alt={post.title}
        className="w-full h-[450px] object-cover rounded-xl mb-8"
      />

      <p className="text-lg leading-8 text-gray-700">
        {post.content}
      </p>
    </main>
  );
}