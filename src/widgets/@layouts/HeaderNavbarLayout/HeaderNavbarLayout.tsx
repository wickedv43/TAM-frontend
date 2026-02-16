import { cloneElement, isValidElement } from 'react'

import { Header } from '@/widgets/header'
import { Navbar } from '@/widgets/navbar'

export type BottomSectionProps = {
  navbar?: boolean
}

export type HeaderNavbarLayoutProps = {
  children?: React.ReactNode
  bottomSection?: React.ReactElement<BottomSectionProps>
  navbar?: boolean
  header?: boolean
}

export const HeaderNavbarLayout = ({ children, navbar = true, header = true, bottomSection }: HeaderNavbarLayoutProps) => {
  const bottomSectionWithNavbar = bottomSection && isValidElement(bottomSection) ? cloneElement(bottomSection, { navbar }) : bottomSection

  return (
    <div className="relative flex min-h-0 w-full flex-1 flex-col">
      {header && <Header />}

      <div className="min-h-0 w-full flex-1 overflow-y-auto">{children}</div>

      {(bottomSection || navbar) && (
        <div className="shrink-0 pb-[env(safe-area-inset-bottom)]">
          {bottomSectionWithNavbar && <div className={`relative`}>{bottomSectionWithNavbar}</div>}
          {navbar && <Navbar />}
        </div>
      )}
    </div>
  )
}
