export default function JobDetailLoading() {
  return (
    <section className="bg-brand-light py-10 sm:py-16" aria-label="Loading job details" role="status">
      <div className="container-x">
        <div className="skeleton mb-6 h-5 w-36 rounded-md" />
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="card space-y-5 p-7 sm:p-10">
            <div className="skeleton h-8 w-3/4 rounded-lg" />
            <div className="flex flex-wrap gap-3">
              <div className="skeleton h-9 w-28 rounded-full" />
              <div className="skeleton h-9 w-32 rounded-full" />
              <div className="skeleton h-9 w-24 rounded-full" />
            </div>
            <div className="skeleton mt-4 h-6 w-40 rounded-md" />
            <div className="space-y-2.5">
              <div className="skeleton h-4 w-full rounded-md" />
              <div className="skeleton h-4 w-5/6 rounded-md" />
              <div className="skeleton h-4 w-4/5 rounded-md" />
            </div>
          </div>
          <div className="card space-y-4 p-7">
            <div className="skeleton h-7 w-48 rounded-lg" />
            <div className="skeleton h-4 w-64 rounded-md" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="skeleton h-12 rounded-xl" />
              <div className="skeleton h-12 rounded-xl" />
              <div className="skeleton h-12 rounded-xl" />
              <div className="skeleton h-12 rounded-xl" />
            </div>
            <div className="skeleton h-24 rounded-xl" />
            <div className="skeleton h-12 w-44 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
