export default function PageHero({ title, text, eyebrow }) {
  return (
    <section className="relative overflow-hidden border-b border-brand/5 bg-gradient-to-br from-brand-light via-white to-sky-50 py-14 sm:py-16 lg:py-20">
      <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-brand/10 blur-3xl" aria-hidden />
      <div className="absolute -bottom-36 right-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden />
      <div className="absolute inset-0 opacity-[0.045] [background-image:radial-gradient(circle_at_center,#073B5C_1px,transparent_1px)] [background-size:24px_24px]" aria-hidden />
      <div className="container-x relative">
        {eyebrow && <p className="mb-4 inline-flex rounded-full border border-brand/10 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand sm:text-sm">{eyebrow}</p>}
        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">{text}</p>}
      </div>
    </section>
  );
}
