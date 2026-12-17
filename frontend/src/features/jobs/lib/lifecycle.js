// Automated Logic 02 — job lifecycle. A "job" is a booking or an awarded job posting;
// both follow the same status flow after the first step (see CLAUDE.md).

const STEP_INFO = {
  pending: { title: 'Booking requested', description: 'Waiting for the organization to accept' },
  open: { title: 'Job posted', description: 'Organizations can send proposals' },
  accepted: { title: 'Accepted', description: 'Organization confirmed the job' },
  assigned: { title: 'Team assigned', description: 'Employees allocated to the job' },
  in_progress: { title: 'In progress', description: 'Work has started on site' },
  completed: { title: 'Completed', description: 'Work finished and confirmed' },
  invoiced: { title: 'Invoiced', description: 'Invoice generated automatically' },
  paid: { title: 'Paid', description: 'Payment confirmed' },
  closed: { title: 'Closed', description: 'Job closed — completion and payment done' },
}

const TERMINAL = {
  cancelled: { title: 'Cancelled', description: 'This job was cancelled' },
  rejected: { title: 'Rejected', description: 'The organization declined this request' },
  disputed: { title: 'Disputed', description: 'Under review by TaskBridge support' },
}

export const lifecycleSteps = (type = 'booking') => [
  type === 'posting' ? 'open' : 'pending',
  'accepted', 'assigned', 'in_progress', 'completed', 'invoiced', 'paid', 'closed',
]

/** Next status a manager/employee can move the job to, or null. */
export const nextStatus = (status, type = 'booking') => {
  const steps = lifecycleSteps(type)
  const index = steps.indexOf(status)
  return index >= 0 && index < steps.length - 1 ? steps[index + 1] : null
}

/** Timeline items for <Timeline/>. */
export function buildLifecycle(status, type = 'booking') {
  const steps = lifecycleSteps(type)

  if (TERMINAL[status]) {
    return [
      { key: steps[0], ...STEP_INFO[steps[0]], state: 'done' },
      { key: status, ...TERMINAL[status], state: 'current' },
    ]
  }

  const current = steps.indexOf(status)
  return steps.map((step, index) => ({
    key: step,
    ...STEP_INFO[step],
    state: index < current || status === 'closed' ? 'done' : index === current ? 'current' : 'upcoming',
  }))
}
