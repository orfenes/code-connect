import type { ReactNode } from 'react'
import { ChainDecoration } from '../atoms/ChainDecoration'

type AuthTemplateProps = { banner: { src: string; alt: string }; children: ReactNode }

export function AuthTemplate({ banner, children }: AuthTemplateProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-page p-4">
      <ChainDecoration className="-top-16 -left-24 h-120 w-72" />
      <ChainDecoration className="-right-16 -bottom-24 h-120 w-72" />
      <div className="relative flex w-full max-w-250 gap-16 rounded-4xl bg-surface p-6 sm:p-12 md:px-19 md:py-14">
        <img src={banner.src} alt={banner.alt} className="hidden w-100 shrink-0 object-cover md:block" />
        <div className="flex w-full flex-col justify-between gap-8 md:max-w-80">{children}</div>
      </div>
    </main>
  )
}
