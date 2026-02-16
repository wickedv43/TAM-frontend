import { modelView } from '@/shared/lib/@molecules/factory'

import { factory } from '../model'
import { AddChannel } from './AddChannel'

export const NewChannel = modelView(factory, ({ model }) => {
  return (
    <div>
      <AddChannel model={model} />
    </div>
  )
})
