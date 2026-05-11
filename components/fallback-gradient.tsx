interface FallbackGradientProps {
  color1: string
  color2: string
}

export default function FallbackGradient({ color1, color2 }: FallbackGradientProps) {
  return (
    <div
      className="absolute inset-0 -z-10"
      style={{
        background: `linear-gradient(to bottom, ${color1}, ${color2})`,
        opacity: 0.9,
      }}
    />
  )
}
