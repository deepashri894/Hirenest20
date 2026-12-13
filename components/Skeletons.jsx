export function JobCardSkeleton() {
  return (
    <div className="card flex flex-col p-6 sm:p-7" aria-hidden="true">
      <div className="flex items-start justify-between gap-3">
        <div className="skeleton h-6 w-3/4 rounded-lg" />
        <div className="skeleton h-6 w-14 rounded-full" />
      </div>
      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
        <div className="skeleton h-4 w-1/2 rounded-md" />
        <div className="skeleton h-4 w-2/3 rounded-md" />
        <div className="skeleton h-4 w-1/3 rounded-md" />
        <div className="skeleton h-4 w-2/5 rounded-md" />
      </div>
      <div className="mt-6 flex gap-3 pt-2">
        <div className="skeleton h-11 flex-1 rounded-xl" />
        <div className="skeleton h-11 w-24 rounded-xl" />
      </div>
    </div>
  );
}

export function JobsGridSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading job listings" role="status">
      {Array.from({ length: count }).map((_, i) => (
        <JobCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function InternshipCardSkeleton() {
  return (
    <div className="card p-7" aria-hidden="true">
      <div className="skeleton h-6 w-2/3 rounded-lg" />
      <div className="mt-3 space-y-2">
        <div className="skeleton h-4 w-full rounded-md" />
        <div className="skeleton h-4 w-5/6 rounded-md" />
      </div>
      <div className="mt-5 flex gap-4">
        <div className="skeleton h-4 w-28 rounded-md" />
        <div className="skeleton h-4 w-24 rounded-md" />
      </div>
      <div className="mt-5 flex items-center justify-between pt-2">
        <div className="skeleton h-4 w-1/2 rounded-md" />
        <div className="skeleton h-10 w-28 rounded-xl" />
      </div>
    </div>
  );
}

export function InternshipsGridSkeleton({ count = 2 }) {
  return (
    <div className="grid gap-6 md:grid-cols-2" aria-label="Loading internships" role="status">
      {Array.from({ length: count }).map((_, i) => (
        <InternshipCardSkeleton key={i} />
      ))}
    </div>
  );
}
