export default function LoadingSkeleton() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse px-5 py-16 sm:px-8" aria-label="Loading page content">
      <div className="mb-4 h-3 w-24 rounded bg-sage" />
      <div className="mb-4 h-10 max-w-xl rounded-lg bg-sage" />
      <div className="mb-12 h-4 max-w-2xl rounded bg-sage" />
      <div className="grid gap-5 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div className="h-52 rounded-3xl border border-sage bg-white p-6" key={item}>
            <div className="mb-6 h-8 w-8 rounded-full bg-sage" />
            <div className="mb-3 h-5 w-2/3 rounded bg-sage" />
            <div className="mb-2 h-3 rounded bg-sage" />
            <div className="h-3 w-4/5 rounded bg-sage" />
          </div>
        ))}
      </div>
    </div>
  );
}
