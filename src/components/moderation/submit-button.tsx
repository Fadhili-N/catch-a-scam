'use client'

import { useFormStatus } from 'react-dom'

/**
 * useFormStatus reads the pending state of the nearest ancestor <form> —
 * it only works inside a Client Component, which is the one thing a
 * plain Server Action <form> can't be, hence this tiny wrapper. Without
 * it, clicking Approve/Reject gave no visible feedback at all while the
 * request was in flight, which is exactly what let a moderator click
 * Approve four times in a row thinking nothing had happened (it had —
 * see the comment on triggerImageAnalysis in moderate/actions.ts for the
 * actual slow part this was masking).
 */
export function SubmitButton({
  children,
  pendingLabel,
  className,
}: {
  children: React.ReactNode
  pendingLabel: string
  className: string
}) {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} className={`${className} disabled:cursor-not-allowed disabled:opacity-50`}>
      {pending ? pendingLabel : children}
    </button>
  )
}
