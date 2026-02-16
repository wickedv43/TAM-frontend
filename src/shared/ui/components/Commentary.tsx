export type CommentaryProps = {
  commentary?: string
}

export const Commentary = ({ commentary }: CommentaryProps) => {
  return commentary ? <p className="px-4 text-[8px] leading-2.5 tracking-[-0.02em] text-(--color-text-secondary)">{commentary}</p> : null
}
