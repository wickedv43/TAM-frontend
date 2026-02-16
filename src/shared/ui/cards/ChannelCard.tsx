import { BaseChannelCard, type BaseChannelCardProps } from './BaseChannelCard'

export type ChannelCardProps = Omit<BaseChannelCardProps, 'status'>

export const ChannelCard: React.FC<ChannelCardProps> = (props: ChannelCardProps) => {
  return <BaseChannelCard {...props} />
}
