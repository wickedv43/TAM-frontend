import type { ReactNode } from 'react'

export type SectionHeadingProps = {
  imgSrc?: string
  heading?: ReactNode
  description?: ReactNode
}

// Это ебаный бред
const getAltFromSrc = (src: string) =>
  src
    .split('/')
    .pop()
    ?.replace(/\.[^/.]+$/, '')
    .replace(/[_-]+/g, ' ') ?? ''

export const SectionHeading = ({ imgSrc, heading, description }: SectionHeadingProps) => {
  return (
    <div className="flex flex-col items-center space-y-1">
      {imgSrc && (
        <img
          className="h-13.75 w-13.75"
          src={imgSrc}
          alt={getAltFromSrc(imgSrc)}
        />
      )}

      {heading && <h2 className="text-base leading-4.75 font-medium tracking-[-0.02em] text-(--color-text-primary)">{heading}</h2>}

      {description && <p className="text-center text-sm tracking-[-0.02em] text-(--color-text-primary)">{description}</p>}
    </div>
  )
}
