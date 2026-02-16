import { useUnit } from 'effector-react'

import { TEXT_BOT_USERNAME, USER_BOT_USERNAME } from '@/shared/constants/app'

import { modelView } from '@/shared/lib/@molecules/factory'
import { Telegram } from '@/shared/lib/@organisms/telegram'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'
import { ButtonSecondary } from '@/shared/ui/buttons/buttonSecondary'
import { SectionHeading } from '@/shared/ui/headings/SectionHeading'
import { InputText } from '@/shared/ui/inputs/inputText'

import { factory } from '../model'

export const AddChannel = modelView(factory, ({ model }) => {
  const { newChannelUsername, isAddChannelLoading } = useUnit({
    newChannelUsername: model.$newChannelUsername,
    isAddChannelLoading: model.$isAddChannelLoading,
  })
  return (
    <div className="mx-auto h-screen w-full max-w-[393px] bg-(--color-bg)">
      <h1 className="pt-3 text-center text-base leading-4.75 font-medium tracking-[-0.02em] text-(--color-text-primary)">Add Channel</h1>
      <div className="mx-4 mt-4">
        <InputText
          value={newChannelUsername}
          placeholder="Channel name that starts with @"
          id="channel_name"
          name="channel_name"
          required
          minLength={1}
          maxLength={30}
          commentary="Must be the same as the channel you’re going to advertise."
          onChange={(e) => model.setNewChannelUsername(e.target.value)}
        />
      </div>
      <div className="mt-7.5">
        <SectionHeading
          imgSrc="/robot.webp"
          description={
            <>
              Аdd bots as channels admins <br />
              with the specified permissions
            </>
          }
        />

        {/* <img
          className="mx-auto flex h-13.75 w-13.75"
          src="/robot.webp"
          alt="robot_telemoji"
        />
        <h2 className="mt-1 text-center text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary)">
          Аdd bots as channels admins <br />
          with the specified permissions
        </h2> */}
      </div>
      <div className="mx-4 mt-4 flex flex-col">
        <div className="flex flex-col">
          <div className="relative flex items-center justify-between rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
            <div className="flex items-center gap-x-1.5">
              <img
                className="h-9.5 w-9.5"
                src="/bot_1_pfp.png"
                alt="bot_1_pfp"
              />
              <div className="flex flex-col">
                <p className="text-xs leading-3.75 text-(--color-text-secondary)">Ad Marketplace</p>
                <a
                  className="mt-1 text-base leading-4.75 tracking-[-0.02em] text-(--color-primary) duration-300 active:text-(--color-secondary)"
                  onClick={() => Telegram.openBotChatFx({ username: TEXT_BOT_USERNAME, toProfile: true })}
                >
                  @{TEXT_BOT_USERNAME}
                </a>
              </div>
            </div>
            <ButtonSecondary onClick={() => navigator.clipboard.writeText(`@${TEXT_BOT_USERNAME}`)}>Copy</ButtonSecondary>
          </div>
          <div className="mx-6">
            <div className="w-full rounded-b-xl bg-(--color-surface) px-6 py-3">
              <div className="flex items-center justify-between pb-3">
                <p className="text-xs leading-3.75 tracking-[-0.02em] text-(--color-text-secondary)/50">
                  {' '}
                  Manage Messages <span className="font-medium">3/3</span>{' '}
                </p>{' '}
                <img
                  alt="check_icon"
                  src="/active_toggle.svg"
                />
              </div>
              {/* divider  1*/}
              <div className="h-px w-full bg-(--color-text-secondary) opacity-30" />
              {/* lower section */}
              <div className="flex items-center space-x-2 py-1.5">
                <img
                  src="/check_icon.svg"
                  alt="check_icon"
                />{' '}
                <p className="text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-secondary)"> Post Messages</p>
              </div>
              <div className="h-px w-full bg-(--color-text-secondary) opacity-10" />
              <div className="flex items-center space-x-2 py-1.5">
                <img
                  src="/check_icon.svg"
                  alt="check_icon"
                />{' '}
                <p className="text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-secondary)"> Edit Messages</p>
              </div>
              <div className="h-px w-full bg-(--color-text-secondary) opacity-10" />
              <div className="flex items-center space-x-2 pt-1.5">
                <img
                  src="/check_icon.svg"
                  alt="check_icon"
                />{' '}
                <p className="text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-secondary)"> Delete Messages</p>
              </div>
            </div>
          </div>
        </div>

        {/* second bot */}

        <div className="relative mt-4 flex items-center justify-between rounded-xl bg-(--color-surface) p-3 shadow-[0_4px_8px_0_rgba(28,28,29,0.1)]">
          <div className="flex items-center gap-x-1.5">
            <img
              className="h-9.5 w-9.5"
              src="/bot_2_pfp.png"
              alt="bot_1_pfp"
            />
            <div className="flex flex-col">
              <p className="text-xs leading-3.75 text-(--color-text-secondary)">Ad Marketplace</p>
              <a
                className="mt-1 text-base leading-4.75 tracking-[-0.02em] text-(--color-primary) duration-300 active:text-(--color-secondary)"
                onClick={() => Telegram.openBotChatFx({ username: USER_BOT_USERNAME, toProfile: true })}
              >
                @{USER_BOT_USERNAME}
              </a>
            </div>
          </div>
          <ButtonSecondary onClick={() => navigator.clipboard.writeText(`@${USER_BOT_USERNAME}`)}>Copy</ButtonSecondary>
        </div>
        <div className="mx-6">
          <div className="w-full rounded-b-xl bg-(--color-surface) px-6 py-3">
            <div className="flex items-center justify-between">
              <p className="text-xs leading-3.75 tracking-[-0.02em] text-(--color-text-secondary)/50">
                {' '}
                Manage Messages <span className="font-medium">3/3</span>{' '}
              </p>{' '}
              <img
                alt="check_icon"
                src="/active_toggle.svg"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 mb-5 flex flex-col gap-y-2 px-4">
        <ButtonPrimary
          onClick={() => model.addChannelClicked()}
          disabled={isAddChannelLoading}
        >
          {' '}
          {isAddChannelLoading ? 'Verifying...' : 'Verify Channel'}
        </ButtonPrimary>
        <p className="px-4 text-[8px] leading-2.5 tracking-[-0.02em] text-(--color-text-secondary)">
          Via pressing this button you are agreeing that we’re able to collect your channel’s statistic.
        </p>
      </div>
    </div>
  )
})
