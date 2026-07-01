import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-3xl font-extrabold text-indigo-600"
        >
          NextBlog
        </Link>

        <div className="space-x-6 font-medium">
          <Link href="/" className="hover:text-indigo-600">
            Home
          </Link>

          <a
            href="https://github.com"
            target="_blank"
            className="hover:text-indigo-600"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}