import { useState, type SubmitEvent } from 'react'
import { ArrowRightIcon } from '../atoms/Icon'
import { Button } from '../atoms/Button'
import { Checkbox } from '../atoms/Checkbox'
import { TextLink } from '../atoms/TextLink'
import { FormField } from '../molecules/FormField'

export type LoginValues = { identifier: string; password: string; remember: boolean }

export function LoginForm({ onSubmit }: { onSubmit: (values: LoginValues) => void }) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ identifier, password, remember })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <FormField label="Email ou usuário" name="identifier" placeholder="usuario123" autoComplete="username" value={identifier} onChange={(e) => setIdentifier(e.target.value)} required />
        <FormField label="Senha" name="password" type="password" placeholder="******" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <div className="flex items-center justify-between">
          <Checkbox label="Lembrar-me" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <TextLink to="/esqueci-a-senha">Esqueci a senha</TextLink>
        </div>
      </div>
      <Button type="submit" fullWidth icon={<ArrowRightIcon />}>
        Login
      </Button>
    </form>
  )
}
