import { useUnit } from 'effector-react'

import { CHANNEL_TAGS, MAXIMUM_CHANNEL_TAGS_COUNT } from '@/shared/constants/channel_tags'
import { TELEGRAM_LANGUAGES } from '@/shared/constants/telegram_languages'

import { modelView } from '@/shared/lib/@molecules/factory'
import { addSuffixBasedOnCount, parsePriceKey, splitPriceKey } from '@/shared/lib/@molecules/text-utils'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { ChannelCardExample } from '@/shared/ui/cards/ChannelCardExample'
import { Label } from '@/shared/ui/components'
import { InputCommentary } from '@/shared/ui/inputs/inputCommentary'
import { PriceInput } from '@/shared/ui/inputs/PriceInput'
import { LanguageSelect } from '@/shared/ui/select/language/LanguageSelect'
import { TagsSelect } from '@/shared/ui/select/tags'

import { AVAILABLE_PRICE_KEYS, factory, MAX_CHANNEL_DESCRIPTION_LENGTH, MIN_CHANNEL_DESCRIPTION_LENGTH } from '../model'

export const ChannelSetUp = modelView(factory, ({ model }) => {
  const {
    //
    channel,
    newChannelLanguageCode,
    newChannelTags,
    newChannelPriceList,
    newChannelDescription,
    isProvideChannelDataLoading,
  } = useUnit({
    channel: model.$channel,
    newChannelLanguageCode: model.$newChannelLanguageCode,
    newChannelTags: model.$newChannelTags,
    newChannelPriceList: model.$newChannelPriceList,
    newChannelDescription: model.$newChannelDescription,
    isProvideChannelDataLoading: model.$isProvideChannelDataLoading,
  })

  return (
    <div className="mx-auto h-screen w-full">
      {/* header  */}
      <div className="sticky top-0 z-10 border-b border-(--color-text-secondary)/10 bg-(--color-bg) pb-4">
        <h1 className="pt-3 text-center text-base leading-4.75 font-medium tracking-[-0.02em] text-(--color-text-primary)">Set up your channel</h1>
        <h2 className="mt-1 text-center text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary)">
          Tell advertisers how your channel works <br />
          You can change this later
        </h2>
      </div>

      <div className="mx-4 scroll-mt-3 space-y-7.5 overflow-scroll pt-4 pb-[25vh]">
        <LanguageSelect
          label="PRIMARY LANGUAGE"
          languages={TELEGRAM_LANGUAGES}
          commentary="Main language of your channel content."
          value={newChannelLanguageCode}
          onChange={(value) => model.setNewChannelLanguageCode(value)}
        />

        <TagsSelect
          label="TAGS"
          placeholder="Select Tags"
          id="channel-tags"
          value={newChannelTags}
          onChange={(value) => model.setNewChannelTags(value)}
          tags={CHANNEL_TAGS}
          commentary="Add up to 5 tags to help advertisers find your channel."
          maxValues={MAXIMUM_CHANNEL_TAGS_COUNT}
        />

        {/* price per post section  */}
        <div className="space-y-3">
          <Label
            label="PRICE PER POST"
            id="price-per-post"
          />
          {AVAILABLE_PRICE_KEYS.map((key) => {
            const { type, top, feed } = splitPriceKey(key)
            const name = `${parsePriceKey({ type, top, feed })}`
            const description = `top for ${top} ${addSuffixBasedOnCount('hour', top)}, ${feed} ${addSuffixBasedOnCount('hour', feed)} in feed`

            return (
              <PriceInput
                key={`price-${key}`}
                priceKey={key}
                name={name}
                description={description}
                value={newChannelPriceList[key] ? newChannelPriceList[key]?.toString() : undefined}
                onChange={(key, value) => model.setNewChannelPriceList({ key, value })}
                placeholder="e.g. 100"
              />
            )
          })}
        </div>

        <InputCommentary
          value={newChannelDescription}
          placeholder="Posting rules, best time to publish, restrictions, etc."
          label="CHANNEL DESCRIPTION (OPTIONAL)"
          commentary="This will be displayed on your channel page. Provide information about the channel and your preferences for offers."
          id="channel_description"
          name="channel_description"
          minLength={MIN_CHANNEL_DESCRIPTION_LENGTH}
          maxLength={MAX_CHANNEL_DESCRIPTION_LENGTH}
          onChange={(e) => model.setNewChannelDescription(e.target.value)}
        />

        <div className="space-y-2">
          <Label
            label="HOW IT LOOKS"
            //   id="channel-example"
          />
          <ChannelCardExample
            subscribers={channel.subscribers}
            views={channel.median_post_views}
            channelName={channel.tg_name}
            tagIds={newChannelTags}
            languageCode={newChannelLanguageCode}
            priceList={newChannelPriceList}
          />
        </div>

        <div className="fixed right-0 bottom-0 left-0 mx-auto flex w-full flex-col justify-center gap-y-2 border-t border-(--color-text-secondary)/10 bg-(--color-bg) px-4 pt-4 pb-5">
          <ButtonPrimary
            disabled={isProvideChannelDataLoading}
            onClick={() => model.provideChannelDataClicked()}
          >
            {' '}
            Verify Channel{' '}
          </ButtonPrimary>
          <p className="px-4 text-[8px] leading-2.5 tracking-[-0.02em] text-(--color-text-secondary)">
            Via pressing this button you are agreeing that we’re able to collect your channel’s statistic.
          </p>
        </div>
      </div>
    </div>
  )
})
