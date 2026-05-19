import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="panel overflow-hidden">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-semibold text-slate-900 dark:text-white">{question}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-brand-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen ? (
        <div className="border-t border-slate-200/70 px-5 py-4 text-sm leading-6 text-slate-600 dark:border-white/10 dark:text-slate-300">
          {answer}
        </div>
      ) : null}
    </div>
  )
}

export default FAQItem
