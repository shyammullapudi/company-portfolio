function InfoCard({ icon: Icon, title, description }) {
  return (
    <article className="panel group h-full p-6 transition duration-300 hover:-translate-y-2 hover:border-brand-200 hover:shadow-glow dark:hover:border-brand-500/30">
      <div className="inline-flex rounded-2xl bg-brand-50 p-3 text-brand-500 dark:bg-brand-500/10">
        <Icon size={22} />
      </div>
      <h3 className="mt-5 font-display text-xl font-bold text-slate-950 dark:text-white">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </article>
  )
}

export default InfoCard
