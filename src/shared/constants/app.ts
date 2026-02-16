export const APP_LINK = ''
export const CHANNEL_LINK = ''

export const VITE_IS_LOCAL_DEV = import.meta.env.VITE_IS_LOCAL_DEV === 'true'
export const IS_DEV = import.meta.env.MODE === 'development' || import.meta.env.VITE_IS_LOCAL_DEV === 'true'
export const IS_PROD = import.meta.env.MODE === 'production' && import.meta.env.VITE_IS_LOCAL_DEV !== 'true'
export const IS_TELEGRAM_LINKS_DISABLED = import.meta.env.VITE_DEV_DISABLE_TELEGRAM_LINKS === 'true'

export const DEV_INIT_DATA: string = import.meta.env.VITE_DEV_INIT_DATA || ''

export const SHOP_TOP_OFFSET = 40
export const SHOP_POPUP_TOP_FREE_SPACE = 24
export const SHOP_TOP_OFFSET_WEB = 20

export const CRYPTO_HEADER_HEIGHT = 66

export const WEB_TOP_OFFSET = CRYPTO_HEADER_HEIGHT + SHOP_POPUP_TOP_FREE_SPACE
export const TMA_TOP_OFFSET = SHOP_TOP_OFFSET + SHOP_POPUP_TOP_FREE_SPACE

export const TEXT_BOT_USERNAME = import.meta.env.VITE_TEXT_BOT_USERNAME
export const USER_BOT_USERNAME = import.meta.env.VITE_USER_BOT_USERNAME

/** App timezone offset from UTC in hours (e.g. 3 = UTC+3). Used for deal date/time display and API conversion. */
export const APP_TIMEZONE_OFFSET_HOURS = 0
