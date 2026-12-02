import type { InputHTMLAttributes, Ref } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & { ref?: Ref<HTMLInputElement> }

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded-sm bg-field px-4 py-2.5 text-sm text-surface placeholder:text-surface/70 focus-visible:outline-2 focus-visible:outline-primary ${className}`}
      {...props}
    />
  )
}
