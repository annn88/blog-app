import type { Metadata } from "next";
import "./globals.css";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

export const metadata: Metadata = {
  title: "NextBlog",
  description: "A modern blog application built with Next.js",
  keywords: [
    "Next.js",
    "Blog",
    "React",
    "Tailwind CSS",
    "SSR",
  ],
  authors: [{ name: "Ann Mariya Biju" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReactQueryProvider>
          {children}
        </ReactQueryProvider>
      </body>
    </html>
  );
}