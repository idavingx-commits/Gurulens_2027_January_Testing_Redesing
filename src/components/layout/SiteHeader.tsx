import { SiteHeaderChrome } from "@/components/layout/SiteHeaderChrome";
import { getCurrentUser } from "@/lib/auth";

export async function SiteHeader() {
  const user = await getCurrentUser();

  return (
    <SiteHeaderChrome
      user={
        user
          ? { id: user.id, name: user.name, role: user.role, avatarKey: user.avatarKey }
          : null
      }
    />
  );
}
