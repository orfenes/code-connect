import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

type TextLinkProps = LinkProps & {
  variant?: 'default' | 'primary'
  icon?: ReactNode
}

const variants = {
  default: 'text-sm text-offwhite underline',
  primary: 'text-base text-primary',
}

export function TextLink({ variant = 'default', icon, className = '', children, ...props }: TextLinkProps) {
  return (
    <Link className={`inline-flex items-center gap-2 hover:opacity-80 ${variants[variant]} ${className}`} {...props}>
      {children}
      {icon}
    </Link>
  )
}
