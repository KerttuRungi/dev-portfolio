type StatItemProps = { count: string; label: string }

export default function StatItem({ count, label }: StatItemProps) {
  return (
    <div className="flex items-baseline gap-4 px-10 py-5">
      <span className="display-text text-[clamp(48px,5vw,95px)] leading-none tracking-[-0.055em] text-au-chico">
        {count}
      </span>
      <span className="text-[clamp(22px,2.2vw,42.9px)] text-au-chico">{label}</span>
    </div>
  )
}
