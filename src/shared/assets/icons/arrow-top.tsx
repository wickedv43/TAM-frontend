import ArrowBottomIcon from './arrow-bottom.svg?react'

export const ArrowTopIcon = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <ArrowBottomIcon
      {...props}
      style={{ transform: 'rotate(180deg)', ...props.style }}
    />
  )
}
