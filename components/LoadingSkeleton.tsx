export default function LoadingSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-2xl bg-white p-6 shadow"
        >
          <div className="mb-4 h-8 rounded bg-gray-300"></div>

          <div className="mb-2 h-4 w-2/3 rounded bg-gray-200"></div>

          <div className="mb-6 h-4 w-1/3 rounded bg-gray-200"></div>

          <div className="h-10 w-28 rounded bg-gray-300"></div>
        </div>
      ))}
    </div>
  );
}