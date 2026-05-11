import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"

interface SocialIconProps {
  href: string
  icon: LucideIcon
  label?: string
}

export default function SocialIcon({ href, icon: Icon, label }: SocialIconProps) {
  return (
    <Link href={href} target="_blank" aria-label={label || "Social media link"}>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full bg-white text-gray-900 hover:bg-gray-100 hover:text-amber-500 transition-colors"
      >
        <Icon className="h-5 w-5" />
      </Button>
    </Link>
  )
}
