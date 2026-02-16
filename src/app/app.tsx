import './app.css'
import 'react-datepicker/dist/react-datepicker.css'
import 'react-range-slider-input/dist/style.css'
import './setup.ts'
import './model.ts'

import { RouterProvider } from 'atomic-router-react'
import { useUnit } from 'effector-react'
import { lazy, Suspense } from 'react'
import { Slide, ToastContainer } from 'react-toastify'

import { appStarted } from '@/shared/config/init.ts'
import { router } from '@/shared/config/router.ts'
import { IS_DEV } from '@/shared/constants/app.ts'

import { Telegram } from '@/shared/lib/@organisms/telegram/index.ts'

import { Pages } from '../screens'
import { ErrorProvider } from './ui/ErrorProvider'

appStarted()

const TelegramButtons = lazy(async () => {
  if (IS_DEV) {
    const module = await import('./ui/TelegramButtons.tsx')
    return { default: module.TelegramButtons }
  }

  return Promise.resolve({ default: () => <></> })
})

const AppContent = (): JSX.Element => {
  const { topButtonsBottom } = useUnit({
    topButtonsBottom: Telegram.viewport.$insetTopButtonsBottom,
  })

  return (
    <RouterProvider router={router}>
      <div
        className="mx-auto flex max-w-5xl flex-col overflow-hidden"
        style={{ paddingTop: topButtonsBottom, height: '100dvh' }}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <Suspense>
            <TelegramButtons />
          </Suspense>
          <div className="flex min-h-0 flex-1 flex-col">
            <Pages />
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar
        newestOnTop
        closeButton={false}
        draggable={false}
        pauseOnHover
        transition={Slide}
        limit={2}
        theme="light"
        toastClassName="telegram-toast"
        rtl={false}
        // pauseOnFocusLoss={false}
        pauseOnFocusLoss
        className={'toast-container'}
        style={{
          paddingTop: `${topButtonsBottom || 16}px`,
        }}
      />
    </RouterProvider>
  )
}

export const App = (): JSX.Element => (
  <ErrorProvider>
    <AppContent />
  </ErrorProvider>
)
