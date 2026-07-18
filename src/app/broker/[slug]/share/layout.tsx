/**
 * Layout for /broker/[slug]/share
 *
 * This is a STANDALONE layout — it intentionally does NOT include
 * the main Navbar or Footer. The share page is a self-contained
 * personal landing page for brokers to share with buyers.
 *
 * It only shows AAVAS branding within the page itself (minimal nav + footer strip).
 */
export default function BrokerShareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
