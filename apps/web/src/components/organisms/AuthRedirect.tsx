import type { ReactNode } from 'react'
import { Text } from '../atoms/Text'
import { TextLink } from '../atoms/TextLink'

type AuthRedirectProps = { question: string; linkLabel: string; to: string; icon?: ReactNode }

export function AuthRedirect({ question, linkLabel, to, icon }: AuthRedirectProps) {
  return (
    <footer className="flex flex-col items-center gap-3">
      <Text className="text-sm">{question}</Text>
      <TextLink to={to} variant="primary" icon={icon}>
        {linkLabel}
      </TextLink>
    </footer>
  )
}
