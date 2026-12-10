type StatItemProps = { count: string; label: string }

export default function StatItem({ count, label }: StatItemProps) {
  return (
    <div className="group flex h-full flex-col gap-3 border-t border-line py-6 transition-colors duration-500 hover:border-accent sm:py-8">
      <span className="display-text text-[clamp(2.5rem,4.5vw,4.25rem)] text-fg transition-colors duration-500 group-hover:text-primary">
        {count}
      </span>
      <span className="label-text text-muted">{label}</span>
    </div>
  )
}
