import { waitlistRows } from '../data/admin'

export function exportWaitlistCsv(showToast: (msg: string) => void) {
  const csv = [
    ['Name', 'Email', 'Interested in', 'Joined'],
    ...waitlistRows.map((r) => [r.name, r.email, r.interests, r.joined]),
  ]
    .map((row) => row.map((cell) => `"${cell}"`).join(','))
    .join('\n')

  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `impacta-waitlist-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)

  showToast('CSV exported')
}