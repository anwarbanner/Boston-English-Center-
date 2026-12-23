import type { Photo } from '../../types/lesson'

export function PhotoCredit({ photo, className = '' }: { photo: Photo; className?: string }) {
  if (!photo.credit) return null

  return (
    <p className={`text-[10px] leading-tight text-muted/80 ${className}`}>
      Photo:{' '}
      {photo.source ? (
        <a href={photo.source} target="_blank" rel="noreferrer" className="underline hover:text-ink">
          {photo.credit}
        </a>
      ) : (
        photo.credit
      )}
    </p>
  )
}
