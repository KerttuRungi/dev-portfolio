import { useEffect, useState } from 'react'

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      // clipboard blocked: the mailto link next to this button still works
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-canvas/30 px-4 py-2 text-sm font-semibold transition-colors duration-300 hover:border-canvas hover:bg-canvas hover:text-fg"
    >
      <span aria-live="polite">{copied ? 'Copied ✓' : 'Copy email'}</span>
    </button>
  )
}
