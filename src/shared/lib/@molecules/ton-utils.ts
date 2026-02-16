import { Address } from '@ton/core'

export const validateTonAddress = (address: string): boolean => {
  if (!address || address.trim() === '') {
    return false
  }

  try {
    Address.parse(address)
    return true
  } catch {
    return false
  }
}

// export const formatTonAddress = (address: string): string => {
//   try {
//     const parsed = Address.parse(address)
//     return parsed.toString({ bounceable: true, urlSafe: true })
//   } catch {
//     return address
//   }
// }
