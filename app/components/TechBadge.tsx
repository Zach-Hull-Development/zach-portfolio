interface TechBadgeProps {
  name: string
}

export function TechBadge({ name }: TechBadgeProps) {
  return (
    <span className="inline-block px-3 py-1 text-sm font-medium bg-zinc-200 text-zinc-900 rounded-full dark:bg-zinc-700 dark:text-zinc-100">
      {name}
    </span>
  )
}
