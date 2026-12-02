import { useId, type InputHTMLAttributes } from 'react'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: string }

export function Checkbox({ label, id, className = '', ...props }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  return (
    <label htmlFor={inputId} className={`flex cursor-pointer items-center gap-2 text-sm text-field ${className}`}>
      <input
        id={inputId}
        type="checkbox"
        className="size-5 cursor-pointer appearance-none rounded-sm border border-primary bg-transparent bg-center bg-no-repeat checked:bg-[url('data:image/svg+xml;utf8,<svg_xmlns=%22http://www.w3.org/2000/svg%22_viewBox=%220_0_20_20%22><path_d=%22M5_10l3_3_7-7%22_fill=%22none%22_stroke=%22%2381fe88%22_stroke-width=%222%22/></svg>')] focus-visible:outline-2 focus-visible:outline-primary"
        {...props}
      />
      {label}
    </label>
  )
}
