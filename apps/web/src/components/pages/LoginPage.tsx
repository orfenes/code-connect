import { ClipboardIcon } from '../atoms/Icon'
import { AuthHeader } from '../organisms/AuthHeader'
import { AuthRedirect } from '../organisms/AuthRedirect'
import { LoginForm } from '../organisms/LoginForm'
import { SocialLogin } from '../organisms/SocialLogin'
import { AuthTemplate } from '../templates/AuthTemplate'

export function LoginPage() {
  return (
    <AuthTemplate banner={{ src: '/banner-login.png', alt: 'Mulher programando em frente a telas com conexões verdes' }}>
      <AuthHeader title="Login" subtitle="Boas-vindas! Faça seu login." />
      <LoginForm onSubmit={(values) => console.log('novo teste validando', values)} />
      <SocialLogin onSelect={(provider) => console.log('social login', provider.name)} />
      <AuthRedirect question="Ainda não tem conta?" linkLabel="Crie seu cadastro!" to="/cadastro" icon={<ClipboardIcon />} />
    </AuthTemplate>
  )
}
