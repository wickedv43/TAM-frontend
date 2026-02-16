import { useUnit } from 'effector-react'
import { motion } from 'motion/react'
import { createPortal } from 'react-dom'

import { springAnimation } from '@/shared/constants/animations'

import { Telegram } from '@/shared/lib/@organisms/telegram'

export const TelegramButtons = () => {
  const {
    //
    insetTop,
    isBackButtonVisible,
  } = useUnit({
    insetTop: Telegram.viewport.$insetTopButtonsTop,
    isBackButtonVisible: Telegram.$isBackButtonVisible,
  })

  return (
    <>
      {createPortal(
        <motion.div
          whileTap={springAnimation}
          style={{
            top: insetTop,
          }}
          className="rounded-2.5 bg-white-10 flex-center fixed left-4 z-[100] h-[29px] w-[70px] border border-[#4E4E4E33] shadow-[inset_0px_4px_2px_0px_#F6F6F640]"
          onClick={() => Telegram.mainButtonClicked()}
        >
          {isBackButtonVisible ? 'back' : 'close'}
        </motion.div>,
        document.body,
      )}

      {createPortal(
        <motion.div
          whileTap={springAnimation}
          className="rounded-2.5 border-black-00/20 bg-white-10 fixed right-4 z-[100] flex items-center justify-center border px-2 py-1 leading-5"
          style={{
            top: insetTop,
          }}
          onClick={() => Telegram.settingsButtonClicked()}
        >
          settings
        </motion.div>,
        document.body,
      )}
    </>
  )
}
