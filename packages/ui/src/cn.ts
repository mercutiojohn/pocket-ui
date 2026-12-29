import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** clsx + tailwind-merge，与 shadcn 的 cn() 同约定 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
