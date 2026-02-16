import channelTags from './channel-tags.json'

export type ChannelTag = {
  id: string
  name: string
}

export const CHANNEL_TAGS: ChannelTag[] = channelTags
export const MINIMUM_CHANNEL_TAGS_COUNT = 1
export const MAXIMUM_CHANNEL_TAGS_COUNT = 5

export const CHANNEL_TAGS_MAP = CHANNEL_TAGS.reduce(
  (acc, tag) => {
    acc[tag.id] = tag.name
    return acc
  },
  {} as Record<string, string>,
)
