import { HeaderNavbarLayout, type HeaderNavbarLayoutProps } from './HeaderNavbarLayout'

export const createHeaderNavbarLayout = (props: HeaderNavbarLayoutProps) => {
  return (localProps: HeaderNavbarLayoutProps) => (
    <HeaderNavbarLayout
      {...props}
      {...localProps}
    />
  )
}
