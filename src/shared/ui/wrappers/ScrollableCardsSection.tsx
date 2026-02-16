export const ScrollableCardsSection = ({ children }: { children: React.ReactNode }) => {
  // TODO: Это не скроллится
  return <div className="no-scrollbar snap-y snap-mandatory scroll-m-4 space-y-3 overflow-scroll py-4">{children}</div>
}
