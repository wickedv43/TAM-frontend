import { type RouteInstance, type RouteParams } from 'atomic-router'
import { Link } from 'atomic-router-react'
import { useUnit } from 'effector-react'
import { memo, useState } from 'react'
import { createPortal } from 'react-dom'

import MyDealsIcon from '@/shared/assets/icons/hand.svg?react'
import MarketplaceIcon from '@/shared/assets/icons/home.svg?react'
import { routes } from '@/shared/config/router'

type NavbarItemProps = {
  text: string
  linkTo: RouteInstance<RouteParams>
  checkRoute?: RouteInstance<RouteParams> | RouteInstance<RouteParams>[]
  icon: React.ReactElement
  children?: React.ReactNode
}

const NavbarItem = ({ text, linkTo, checkRoute, icon, children }: NavbarItemProps): JSX.Element => {
  if (checkRoute === undefined) {
    checkRoute = linkTo
  }

  const routesIsActiveStores = Array.isArray(checkRoute) ? checkRoute.map((r) => r.$isOpened) : [checkRoute.$isOpened]
  const isRoutesActive = useUnit(routesIsActiveStores)
  const isActive = isRoutesActive.some(Boolean)

  const [_, setIsPressed] = useState(false)

  const handleClick = () => {
    setIsPressed(true)
    setTimeout(() => setIsPressed(false), 150)
  }

  return (
    <Link
      onClick={handleClick}
      className={`flex basis-1/2 flex-col items-center justify-center gap-y-0.5 py-5 text-sm leading-4.25 font-medium transition-colors duration-300 select-none active:bg-(--color-text-secondary)/5 ${
        isActive ? 'text-(--color-primary)' : 'text-(--color-text-secondary)'
      }`}
      to={linkTo}
    >
      {icon}
      {text}
      {children}
    </Link>
  )
}

export const Navbar = memo((): JSX.Element => {
  return createPortal(
    <div className="safe-area-inset-bottom fixed right-0 bottom-0 left-0 z-50 flex w-full items-center justify-between rounded-t-3xl bg-(--color-surface)">
      <NavbarItem
        text="Marketplace"
        linkTo={routes.marketplace}
        icon={<MarketplaceIcon />}
      />
      <div className="flex h-11.75 w-px bg-(--color-text-secondary)/20" />
      <NavbarItem
        text="My Deals"
        linkTo={routes.deals.my}
        icon={<MyDealsIcon />}
      />
    </div>,
    document.body,
  )
})
