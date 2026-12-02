import type { SVGProps } from 'react'

export function ChainDecoration({ className = '', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 228 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="46"
      aria-hidden="true"
      className={`pointer-events-none absolute text-chain ${className}`}
      {...props}
    >
      <rect x="23" y="140" width="182" height="197" rx="91" />
      <rect x="23" y="23" width="182" height="197" rx="91" />
    </svg>
  )
}
