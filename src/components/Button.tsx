import type { ComponentPropsWithoutRef, ElementType } from 'react'

type Variante = 'primario' | 'escuro' | 'claro'

const variantes: Record<Variante, string> = {
  primario: 'bg-ambar text-white hover:bg-chocolate',
  escuro: 'bg-chocolate text-white hover:bg-ambar',
  claro: 'bg-caramelo text-chocolate hover:bg-white',
}

type ButtonProps<T extends ElementType> = {
  as?: T
  variant?: Variante
  className?: string
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'variant' | 'className'>

export default function Button<T extends ElementType = 'button'>({
  as,
  variant = 'primario',
  className = '',
  ...props
}: ButtonProps<T>) {
  const Tag: ElementType = as ?? 'button'
  return (
    <Tag
      className={`inline-flex min-h-12 items-center justify-center rounded-full px-7 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ambar motion-reduce:transition-none ${variantes[variant]} ${className}`}
      {...props}
    />
  )
}
