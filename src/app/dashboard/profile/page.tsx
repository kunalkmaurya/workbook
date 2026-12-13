import { ProfileContent } from "@/components/dashboard/profile-content";
import { requireAuth } from "@/lib/auth";

export default async function ProfilePage() {
  const user = await requireAuth();
  return <ProfileContent user={user} />;
}
