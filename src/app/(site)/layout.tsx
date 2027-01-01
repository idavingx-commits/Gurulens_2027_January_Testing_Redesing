import { MobileNav } from "@/components/layout/MobileNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getCurrentUser } from "@/lib/auth";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const user = await getCurrentUser();

  return (
    <div className="aurora flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="site-main flex-1 pt-[4.75rem] pb-[calc(7.5rem+env(safe-area-inset-bottom))] lg:pt-24 lg:pb-0">{children}</main>
      <SiteFooter />
      <MobileNav role={user?.role ?? null} />
    </div>
  );
}
