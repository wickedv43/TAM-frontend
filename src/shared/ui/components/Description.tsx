import { Label } from './Label'

type DescriptionProps = {
  label?: string
  description: string
  maxLines?: number
}

export const Description = ({ label, description, maxLines }: DescriptionProps) => {
  return (
    <div className="flex flex-col gap-y-2">
      {label && <Label label={label} />}
      <div className="flex w-full rounded-xl bg-(--color-surface) p-3.75 transition-all duration-200 ease-out">
        <div
          className="w-full max-w-[85%] min-w-0 text-sm leading-4.25 tracking-[-0.02em] break-words whitespace-pre-wrap text-(--color-text-primary)"
          style={
            maxLines != null
              ? {
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  WebkitLineClamp: maxLines,
                  overflow: 'hidden',
                }
              : undefined
          }
        >
          {description}
        </div>
      </div>
    </div>
  )
}
