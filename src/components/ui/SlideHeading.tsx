export function SlideHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="mb-6 text-center sm:mb-8">
      <h2 className="title-gradient pb-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 font-semibold">{subtitle}</p>}
    </header>
  )
}
