import { useUnit } from 'effector-react'
import { useEffect, useState } from 'react'

import { $$CustomerModel } from '@/entities/@atoms/customer'

import { ButtonPrimary } from '@/shared/ui/buttons/buttonPrimary'

export const Deposit = () => {
  const { customerData } = useUnit({
    customerData: $$CustomerModel.$data,
  })

  const depositAddress = customerData?.address_nonbounceable ?? ''

  const [copied, setCopied] = useState(false)

  const truncateMiddle = (value: string, start = 4, end = 4) => {
    if (!value || value.length <= start + end) return value
    return `${value.slice(0, start)}...${value.slice(-end)}`
  }

  const handleCopy = async () => {
    if (!depositAddress) return

    await navigator.clipboard.writeText(depositAddress)
    setCopied(true)
  }

  // reset after 2s
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  return (
    <div className="mx-auto h-screen w-full px-4">
      <div className="mt-4 flex w-full flex-col rounded-xl bg-(--color-surface) p-3">
        <h2 className="text-center text-base leading-4.75 font-medium tracking-[-0.02em] text-(--color-text-primary)">Deposit</h2>
        <p className="mt-1 text-center text-sm leading-4.25 tracking-[-0.02em] text-(--color-text-primary)">
          To deposit send tokens <br />
          to this address
        </p>
        <p className="mt-8.5 mb-10 text-center text-sm leading-4.25 text-(--color-text-secondary) transition-all duration-200">
          {truncateMiddle(depositAddress)}
        </p>
        <ButtonPrimary
          disabled={copied}
          alternative
          onClick={handleCopy}
        >
          {copied ? 'Copied' : 'Copy Address'}
        </ButtonPrimary>
      </div>
    </div>
  )
}
