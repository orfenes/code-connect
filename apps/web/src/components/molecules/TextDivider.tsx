export function TextDivider({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-4 text-sm text-offwhite">
      <span className="h-px flex-1 bg-field" />
      {children}
      <span className="h-px flex-1 bg-field" />
    </div>
  )
}
