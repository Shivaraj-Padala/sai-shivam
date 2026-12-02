import { img } from '../../lib/assets'

interface PictureProps {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
  style?: React.CSSProperties
  width?: number
  height?: number
}

/** Responsive render image (800w / 1600w WebP). */
export function Picture({ src, alt, className = '', sizes = '(min-width: 1024px) 50vw, 100vw', priority, style, width = 1600, height = 1000 }: PictureProps) {
  const s = img(src)
  return (
    <img
      src={s.src}
      srcSet={s.srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      className={className}
      style={style}
    />
  )
}
