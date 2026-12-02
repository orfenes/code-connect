import { SocialButton } from '../molecules/SocialButton'
import { TextDivider } from '../molecules/TextDivider'

export type SocialProvider = { name: string; src: string }

const defaultProviders: SocialProvider[] = [
  { name: 'Github', src: '/github.png' },
  { name: 'Gmail', src: '/gmail.png' },
]

type SocialLoginProps = {
  providers?: SocialProvider[]
  onSelect: (provider: SocialProvider) => void
}

export function SocialLogin({ providers = defaultProviders, onSelect }: SocialLoginProps) {
  return (
    <section className="flex flex-col items-center gap-3">
      <TextDivider>ou entre com outras contas</TextDivider>
      <div className="flex gap-6">
        {providers.map((provider) => (
          <SocialButton key={provider.name} src={provider.src} alt={provider.name} onClick={() => onSelect(provider)} />
        ))}
      </div>
    </section>
  )
}
