import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section text-center">
      <div className="container-x">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">404</p>
        <h1 className="mt-2 text-4xl font-extrabold">Page not found</h1>
        <p className="mt-3 text-slate-600">The page you’re looking for doesn’t exist or has moved.</p>
        <Link href="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </section>
  );
}
