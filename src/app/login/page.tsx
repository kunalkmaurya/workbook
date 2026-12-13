import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth";
import { getCurrentUser } from "@/lib/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const user = await getCurrentUser();
  if (user) {
    redirect("/dashboard");
  }

  const params = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-[#F4F4F4] px-4 py-12 text-[#161616]">
      <LoginForm nextPath={params.next} />
    </main>
  );
}
