import Avatar from '@/components/ui/Avatar'
import { shiftJobs, SHIFT_TYPES, TODAY, WEEK_DAYS } from '@/features/employees/data/mockWorkforce'
import { formatDayMonth, formatShortDate, formatWeekday } from '@/lib/format'

/**
 * Employees × days rota grid.
 * rota: { [employeeId]: ['M','A','O','L', …7] }; onCellClick(employee, dayIndex) makes cells editable.
 */
export default function WeekSchedule({ employees, rota, onCellClick, showNames = true }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] table-fixed border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            {showNames && <th scope="col" className="sticky left-0 z-10 w-52 border-b border-line bg-surface px-4 py-3 text-[11px] font-extrabold tracking-wider text-faint uppercase">Employee</th>}
            {WEEK_DAYS.map((day) => {
              const [weekday, rest] = [formatWeekday(day), formatDayMonth(day)]
              return (
                <th key={day} scope="col" className={`border-b border-line px-2 py-3 text-center ${day === TODAY ? 'bg-brand-50' : ''}`}>
                  <span className={`block text-[11px] font-extrabold uppercase ${day === TODAY ? 'text-brand-600' : 'text-faint'}`}>{weekday}</span>
                  <span className="text-xs font-bold text-ink">{rest}</span>
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              {showNames && (
                <th scope="row" className="sticky left-0 z-10 border-b border-line bg-surface px-4 py-2 font-normal">
                  <span className="flex items-center gap-2.5">
                    <Avatar name={employee.name} size="sm" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-ink">{employee.name}</span>
                      <span className="block truncate text-[11px] text-subtle">{employee.title}</span>
                    </span>
                  </span>
                </th>
              )}
              {WEEK_DAYS.map((day, index) => {
                const code = rota[employee.id]?.[index] ?? 'O'
                const shift = SHIFT_TYPES[code]
                const job = shiftJobs.find((j) => j.employeeId === employee.id && j.date === day)
                const Cell = onCellClick ? 'button' : 'div'
                return (
                  <td key={day} className={`border-b border-line p-1.5 ${day === TODAY ? 'bg-brand-50/50' : ''}`}>
                    <Cell
                      {...(onCellClick ? { type: 'button', onClick: () => onCellClick(employee, index), 'aria-label': `${employee.name}, ${formatShortDate(day)}: ${shift.label}` } : {})}
                      className={`flex h-16 w-full flex-col justify-center rounded-lg border px-2 text-left text-[11px] ${shift.className} ${onCellClick ? 'cursor-pointer transition hover:brightness-95' : ''}`}
                    >
                      <span className="font-extrabold">{shift.label}</span>
                      {shift.time && <span className="opacity-80">{shift.time}</span>}
                      {job && <span className="mt-0.5 truncate rounded bg-white/70 px-1 font-bold text-ink" title={`${job.ref} · ${job.label}`}>{job.label}</span>}
                    </Cell>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
