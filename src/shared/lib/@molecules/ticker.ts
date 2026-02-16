import { createEvent } from 'effector'
import { interval } from 'patronum'

export const createTicker = ({ tickInterval }: { tickInterval: number }) => {
  const start = createEvent<void>()
  const stop = createEvent<void>()

  const { tick, isRunning: $isRunning } = interval({
    timeout: tickInterval,
    start,
    stop,
  })

  return {
    start,
    stop,
    tick,
    $isRunning,
  }
}

export const mainTicker = createTicker({ tickInterval: 1000 })
