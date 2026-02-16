import { Telegram } from '@/shared/lib/@organisms/telegram'

export const ChannelHeader = ({
  tg_name,
  tg_username,
  subscribers,
  tg_picture,
}: {
  tg_name: string
  tg_username?: string
  subscribers: number
  tg_picture: string
}) => {
  return (
    <div className="mt-3 flex w-full flex-col items-center border-b border-(--color-text-secondary)/10 bg-(--color-bg) pb-2">
      <img
        className="h-8.5 w-8.5"
        src={tg_picture && tg_picture.length > 0 ? tg_picture : '/ogre_mage_pfp_channel.png'}
        alt="icon"
      />
      <h1 className="mt-2 text-center text-base leading-4.75 font-medium tracking-[-0.02em] text-(--color-text-primary)">{tg_name}</h1>
      <span className="mt-0.5 text-xs text-(--color-text-secondary)">{subscribers} members</span>

      {tg_username && (
        <a
          onClick={() => Telegram.openTelegramChatFx({ username: tg_username, toProfile: true })}
          className="mt-1.5 text-xs leading-3.75 tracking-[-0.02em] text-(--color-primary) duration-300 active:text-(--color-secondary)"
        >
          @{tg_username}
        </a>
      )}
    </div>
  )
}
