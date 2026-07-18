/**
 * Layout for /broker/* dashboard pages
 *
 * The broker dashboard uses its own BrokerSidebar, so the
 * main site Navbar and Footer are excluded here.
 * Each dashboard page renders its own layout via BrokerSidebar.
 */
export default function BrokerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
