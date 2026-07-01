export async function getPosts() {
  const res = await fetch(
    "https://6a453bbdaab3faec3f69abf6.mockapi.io/posts",
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}