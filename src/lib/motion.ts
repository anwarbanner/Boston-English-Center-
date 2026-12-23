import type { CSSProperties } from 'react'

export const riseDelay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties
