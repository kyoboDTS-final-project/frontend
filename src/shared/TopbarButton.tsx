import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './TopbarButton.module.css'

type TopbarButtonProps = {
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>

export function TopbarButton({ children, type = 'button', ...props }: TopbarButtonProps) {
  return (
    <button type={type} className={styles.button} {...props}>
      {children}
    </button>
  )
}
