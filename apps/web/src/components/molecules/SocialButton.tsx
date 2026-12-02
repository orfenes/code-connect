import type { ButtonHTMLAttributes } from 'react'

type SocialButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { src: string; alt: string }

export function SocialButton({ src, alt, className = '', ...props }: SocialButtonProps) {
  return (
    <button type="button" className={`cursor-pointer transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-primary ${className}`} {...props}>
      <img src={src} alt={alt} />
    </button>
  )
}
