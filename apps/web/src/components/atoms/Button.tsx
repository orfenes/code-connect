import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: ReactNode
  fullWidth?: boolean
}

export function Button({ icon, fullWidth, className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 font-semibold text-surface transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
      {icon}
    </button>
  )
}
