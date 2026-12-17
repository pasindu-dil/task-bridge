/** Minimal vertical bar chart. data: [{ label, value }]; format renders the tooltip value. */
export default function BarChart({ data, format = String, height = 180, highlightLast = true }) {
  const max = Math.max(...data.map((d) => d.value), 1)

  return (
    <div>
      <div className="flex items-end gap-2 sm:gap-3" style={{ height }}>
        {data.map((d, i) => {
          const isLast = highlightLast && i === data.length - 1
          return (
            <div key={d.label} className="group relative flex h-full flex-1 items-end">
              <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded-md bg-ink px-1.5 py-0.5 text-[10px] font-bold whitespace-nowrap text-white opacity-0 transition group-hover:opacity-100">
                {format(d.value)}
              </span>
              <span
                className={`w-full rounded-t-md transition ${isLast ? 'bg-brand-500' : 'bg-brand-300 group-hover:bg-brand-400'}`}
                style={{ height: `${(d.value / max) * 100}%` }}
                aria-label={`${d.label}: ${format(d.value)}`}
              />
            </div>
          )
        })}
      </div>
      <div className="mt-2 flex gap-2 border-t border-line pt-2 sm:gap-3">
        {data.map((d) => <span key={d.label} className="flex-1 text-center text-[10px] font-bold text-faint">{d.label}</span>)}
      </div>
    </div>
  )
}
