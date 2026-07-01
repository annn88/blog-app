import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BlogList from "@/components/BlogList";
import { getPosts } from "@/lib/api";

export default async function Home() {
  const posts = await getPosts();

  return (
    <>
      <Navbar />
      <Hero />

      <main className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="mb-8 text-3xl font-bold">
          Latest Posts
        </h2>

        <BlogList posts={posts} />
      </main>
    </>
  );
}