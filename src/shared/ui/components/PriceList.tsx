import { useEffect } from 'react'

import type { ChannelPrices } from '@/shared/api/types'

import { parsePriceKey, splitPriceKey } from '@/shared/lib/@molecules/text-utils'

import { Label } from './Label'

export type PriceListProps = {
  prices: ChannelPrices
  label?: string
  onSelect?: (priceKey: keyof ChannelPrices) => void
  selectedPriceKey?: keyof ChannelPrices
}

export const PriceList = ({ prices, label, onSelect, selectedPriceKey }: PriceListProps) => {
  const handleSelect = (priceKey: string) => {
    if (!onSelect) {
      return
    }

    onSelect(priceKey as keyof ChannelPrices)
  }

  useEffect(() => {
    const keys = Object.keys(prices)
    if (keys.length === 1 && onSelect) {
      onSelect(keys[0] as keyof ChannelPrices)
    }
  }, [])

  return (
    <div className="mt-7.5 flex flex-col gap-y-2">
      <Label
        label={label ?? 'PRICE LIST'}
        id="price-per-post"
      />
      {Object.entries(prices).map(([priceKey, price]) => {
        const { type, top, feed } = splitPriceKey(priceKey)

        return (
          <div
            onClick={() => handleSelect(priceKey)}
            className={`flex justify-between rounded-xl bg-(--color-surface) ${selectedPriceKey === priceKey ? 'border border-(--color-primary)' : ''} p-3.75`}
            key={priceKey}
          >
            <h3 className="text-sm text-(--color-text-primary)">{parsePriceKey({ type, top, feed })} hours in feed</h3>

            <div className={`flex items-center rounded-full bg-(--color-surface)`}>
              <input
                className="pointer-events-none mr-1 w-25 text-right text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary) outline-none"
                type="text"
                value={price}
                readOnly
              />
              <span className="text-sm leading-4.25 tracking-[-0.02em] text-(--color-primary)/50">TON</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
