import { cn } from "@/lib/utils"

type AvatarProps = {
  src: string
  alt: string
  size?: number
  className?: string
  ring?: boolean
}

export function Avatar({ src, alt, size = 40, className, ring = false }: AvatarProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-full bg-secondary",
        ring && "ring-2 ring-primary/30 ring-offset-2 ring-offset-background",
        className,
      )}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        width={size}
        height={size}
        className="h-full w-full object-cover"
      />
    </span>
  )
}
