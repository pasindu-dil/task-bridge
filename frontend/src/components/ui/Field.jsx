/** Form field wrapper: label above, hint below. Put any input inside. */
export default function Field({ label, hint, required, className = '', children }) {
  return (
    <label className={`grid gap-1.5 ${className}`}>
      <span className="text-xs font-extrabold text-ink">
        {label}{required && <span className="text-danger-500"> *</span>}
      </span>
      {children}
      {hint && <span className="text-[11px] text-subtle">{hint}</span>}
    </label>
  )
}
