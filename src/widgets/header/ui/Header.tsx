import { Telegram } from '@/shared/lib/@organisms/telegram'

import { ProfileBalance } from './ProfileBalance'

export const Header = () => {
  return (
    <div className="border-b border-(--color-text-secondary)/10 bg-(--color-bg) pb-4">
      {/* Profile + balance top up + menu  */}
      <div className="mt-2 flex justify-between px-4">
        <ProfileBalance />
        <div
          // copy init data to clipboard
          onClick={() => navigator.clipboard.writeText(Telegram.WebApp.initData)}
          className="rounded-full border-(--color-surface) bg-(--color-surface)/80 px-3 py-1.5 text-sm leading-4.25 font-medium tracking-[-0.02em] text-(--color-text-secondary)/50"
        >
          Menu
        </div>
      </div>
    </div>
  )
}
