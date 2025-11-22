interface ThreeDotsAnimationProps {
  variant?: "bounce" | "typing" | "scale" | "opacity"
  color?: string
  size?: "sm" | "md" | "lg"
}

const sizeClasses = {
  sm: "w-2 h-2",
  md: "w-3 h-3",
  lg: "w-4 h-4",
}

const defaultColor = "bg-[#656565]"

export function ThreeDotsAnimation({ variant = "bounce", color = defaultColor, size = "md" }: ThreeDotsAnimationProps) {
  const dotClass = `${sizeClasses[size]} rounded-full ${color}`

  if (variant === "typing") {
    return (
      <style>{`
        @keyframes typing {
          0%, 60%, 100% { opacity: 0.4; }
          30% { opacity: 1; }
        }
        .dot-typing-1 { animation: typing 1.4s infinite; }
        .dot-typing-2 { animation: typing 1.4s 0.2s infinite; }
        .dot-typing-3 { animation: typing 1.4s 0.4s infinite; }
      `}</style>
    )
  }

  if (variant === "scale") {
    return (
      <style>{`
        @keyframes scale {
          0%, 100% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1); opacity: 1; }
        }
        .dot-scale-1 { animation: scale 1.2s infinite; }
        .dot-scale-2 { animation: scale 1.2s 0.2s infinite; }
        .dot-scale-3 { animation: scale 1.2s 0.4s infinite; }
      `}</style>
    )
  }

  if (variant === "opacity") {
    return (
      <style>{`
        @keyframes opacity-fade {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        .dot-opacity-1 { animation: opacity-fade 1.6s infinite; }
        .dot-opacity-2 { animation: opacity-fade 1.6s 0.3s infinite; }
        .dot-opacity-3 { animation: opacity-fade 1.6s 0.6s infinite; }
      `}</style>
    )
  }

  // Default bounce variant
  return (
    <style>{`
      @keyframes bounce-dots {
        0%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(-8px); }
      }
      .dot-bounce-1 { animation: bounce-dots 1.4s infinite; }
      .dot-bounce-2 { animation: bounce-dots 1.4s 0.2s infinite; }
      .dot-bounce-3 { animation: bounce-dots 1.4s 0.4s infinite; }
    `}</style>
  )
}

type AnimationDotsProps = ThreeDotsAnimationProps

export function BounceDotsAnimation({ color = defaultColor, size = "md" }: AnimationDotsProps) {
  const dotClass = `${sizeClasses[size]} rounded-full ${color} `

  return (
    <>
      <ThreeDotsAnimation variant="bounce" color={color} size={size} />
      <div className="flex gap-2 items-center justify-center">
        <div className={`${dotClass} dot-bounce-1`} />
        <div className={`${dotClass} dot-bounce-2`} />
        <div className={`${dotClass} dot-bounce-3`} />
      </div>
    </>
  )
}


export function ScaleDotsAnimation({ color = defaultColor, size = "md" }: AnimationDotsProps) {
  const dotClass = `${sizeClasses[size]} rounded-full ${color}`

  return (
    <>
      <ThreeDotsAnimation variant="scale" color={color} size={size} />
      <div className="flex gap-2 items-center justify-center">
        <div className={`${dotClass} dot-scale-1`} />
        <div className={`${dotClass} dot-scale-2`} />
        <div className={`${dotClass} dot-scale-3`} />
      </div>
    </>
  )
}