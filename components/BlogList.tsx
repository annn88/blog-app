"use client";

import { useMemo, useState } from "react";
import BlogCard from "./BlogCard";
import SearchBar from "./SearchBar";

type Post = {
  id: string;
  title: string;
  author: string;
  date: string;
};

type BlogListProps = {
  posts: Post[];
};

export default function BlogList({ posts }: BlogListProps) {
  const [search, setSearch] = useState("");

  const filteredPosts = useMemo(() => {
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [posts, search]);

  return (
    <>
      <SearchBar onSearch={setSearch} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <BlogCard
              key={post.id}
              id={post.id}
              title={post.title}
              author={post.author}
              date={post.date}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 text-lg col-span-full">
            No posts found.
          </p>
        )}
      </div>
    </>
  );
}