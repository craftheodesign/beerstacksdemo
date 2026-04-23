import { type ReactNode } from 'react'

interface Props {
  sidebar: ReactNode
  topbar: ReactNode
  mobileTopbar: ReactNode
  mobileSearch?: ReactNode
  mobileNav: ReactNode
  children: ReactNode
}

export function AppShell({ sidebar, topbar, mobileTopbar, mobileSearch, mobileNav, children }: Props) {
  return (
    <div className="app-root">
      <div className="hidden lg:block">
        {sidebar}
      </div>

      <main className="main">
        <div className="lg:hidden">
          {mobileTopbar}
        </div>
        {mobileSearch && <div className="lg:hidden">{mobileSearch}</div>}
        <div className="hidden lg:block">
          {topbar}
        </div>
        <div className="content">
          {children}
        </div>
      </main>

      <div className="lg:hidden">
        {mobileNav}
      </div>
    </div>
  )
}
