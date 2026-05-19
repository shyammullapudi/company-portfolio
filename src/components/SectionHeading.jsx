function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <div className={`${alignment} animate-fade-up`}>
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
        {title}
      </h2>
      <p className="section-copy mt-4">{description}</p>
    </div>
  )
}

export default SectionHeading
