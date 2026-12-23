export const countWords = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0)

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export const pad = (n: number) => String(n).padStart(2, '0')
