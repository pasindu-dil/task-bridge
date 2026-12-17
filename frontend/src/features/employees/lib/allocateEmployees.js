// Automated Logic 01 — intelligent employee allocation.
// Ranks employees for a job by skills, availability (shift + leave) and workload.
// Pure function so it can later move to the Django backend unchanged in spirit.

const SHIFT_HOURS = { M: ['08:00', '16:00'], A: ['12:00', '20:00'] }

// Words in a service name that map to a specific employee skill.
const SKILL_HINTS = [
  [/post-construction|renovation/i, 'Post-construction'],
  [/kitchen/i, 'Kitchen'],
  [/sofa|carpet|upholstery/i, 'Carpet care'],
  [/move|shifting/i, 'Move-in/out'],
  [/window|glass/i, 'Window cleaning'],
]

// Monday = 0 … Sunday = 6 (rota arrays start on Monday).
const weekdayIndex = (isoDate) => (new Date(`${isoDate}T00:00`).getDay() + 6) % 7

const overlapsLeave = (employeeId, date, leaveRequests) =>
  leaveRequests.some((l) => l.employeeId === employeeId && l.status === 'approved' && l.from <= date && date <= l.to)

/**
 * @param job  { category, service, date, start, end }
 * @param ctx  { employees, rota, leaveRequests }
 * @returns [{ employee, score (0-100), eligible, reasons[], blockers[] }] best first
 */
export function rankEmployees(job, { employees, rota, leaveRequests }) {
  const hintedSkill = SKILL_HINTS.find(([pattern]) => pattern.test(job.service ?? ''))?.[1]

  return employees
    .map((employee) => {
      const reasons = []
      const blockers = []
      let score = 0

      // 1. Skills
      if (employee.categories.includes(job.category)) {
        score += 35
        reasons.push('Qualified for this category')
      } else {
        blockers.push('Not qualified for this category')
      }
      if (hintedSkill && employee.skills.includes(hintedSkill)) {
        score += 20
        reasons.push(`${hintedSkill} specialist`)
      }

      // 2. Availability: status, approved leave, shift on the day
      const code = rota[employee.id]?.[weekdayIndex(job.date)] ?? 'O'
      if (employee.status === 'on_leave' || code === 'L' || overlapsLeave(employee.id, job.date, leaveRequests)) {
        blockers.push('On approved leave')
      } else if (code === 'O') {
        blockers.push('Day off on the rota')
      } else {
        const [from, to] = SHIFT_HOURS[code]
        if (job.start >= from && job.end <= to) {
          score += 20
          reasons.push(`${code === 'M' ? 'Morning' : 'Afternoon'} shift covers the job`)
        } else {
          score += 8
          reasons.push('Partly outside shift hours (overtime)')
        }
      }

      // 3. Workload and performance
      score -= employee.activeJobs * 8
      if (employee.activeJobs) reasons.push(`${employee.activeJobs} active job${employee.activeJobs > 1 ? 's' : ''}`)
      if (employee.hoursThisWeek > 36) {
        score -= 10
        reasons.push('Near weekly hour limit')
      } else {
        score += 5
      }
      score += Math.round(employee.rating * 4)

      return {
        employee,
        score: Math.max(0, Math.min(100, score)),
        eligible: blockers.length === 0,
        reasons,
        blockers,
      }
    })
    .sort((a, b) => Number(b.eligible) - Number(a.eligible) || b.score - a.score)
}
