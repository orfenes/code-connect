import { Heading } from '../atoms/Heading'
import { Text } from '../atoms/Text'

type AuthHeaderProps = { title: string; subtitle: string }

export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  return (
    <header className="flex flex-col gap-8">
      <Heading>{title}</Heading>
      <Text className="text-xl">{subtitle}</Text>
    </header>
  )
}
