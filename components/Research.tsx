import { portfolioData } from "@/data/portfolio";

export default function Research() {
  return (
    <section id="research" aria-labelledby="research-heading" className="px-6 py-28 md:px-20">
      <div className="mb-12 flex items-center gap-6">
        <h2 id="research-heading" className="text-4xl font-bold text-white md:text-5xl">
          Research &amp; Publications
        </h2>
        <div aria-hidden="true" className="hidden h-px flex-1 bg-white/10 sm:block" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {portfolioData.research.map(({ title, status, description, paper }) => (
          <article
            key={title}
            className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
          >
            <p className="text-sm font-medium text-emerald-400">{status}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-white md:text-2xl">
              {title}
            </h3>
            <p className="mt-3 flex-1 text-[15px] leading-7 text-gray-400">{description}</p>
            {paper && (
              <a
                href={paper.url}
                aria-label={`${paper.label} — ${title}`}
                className="mt-5 self-start text-sm font-medium text-emerald-300 underline underline-offset-4 hover:text-white"
              >
                {paper.label}
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
