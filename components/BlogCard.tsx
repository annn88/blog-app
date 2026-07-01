import Link from "next/link";

type BlogCardProps = {
  id: string;
  title: string;
  author: string;
  date: string;
};

export default function BlogCard({
  id,
  title,
  author,
  date,
}: BlogCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <img
        src={`https://picsum.photos/600/300?random=${id}`}
        alt={title}
        className="h-56 w-full object-cover"
      />

      <div className="p-6">
        <h2 className="mb-3 line-clamp-2 text-2xl font-bold">
          {title}
        </h2>

        <p className="mb-2 text-gray-600">
          By <span className="font-semibold">{author}</span>
        </p>

        <p className="mb-6 text-sm text-gray-500">
          {new Date(date).toLocaleDateString()}
        </p>

        <Link
          href={`/posts/${id}`}
          className="rounded-lg bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}