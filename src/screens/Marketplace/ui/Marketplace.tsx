import { Channels } from '@/screens/Marketplace/ui/Channels'

import { modelView } from '@/shared/lib/@molecules/factory'

import { factory } from '../model'

export const Marketplace = modelView(factory, ({ model }) => {
  return (
    <div className="px-[16px]">
      <Channels model={model} />
    </div>
  )
})
