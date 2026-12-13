import { redirect } from "next/navigation";
import { SignupForm } from "@/components/auth";
import { getCurrentUser } from "@/lib/auth";

export default async function SignupPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#F4F4F4] px-4 py-12 text-[#161616]">
      <SignupForm />
    </main>
  );
}
