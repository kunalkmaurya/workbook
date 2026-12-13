"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthBrandHeader } from "./brand-header";

export function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Unable to create account.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error while creating account.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-md border border-[#E0E0E0] bg-white p-7 sm:p-8">
      <AuthBrandHeader
        eyebrow="Registration"
        title="Create your account"
        subtitle="New accounts are provisioned with the End User role."
      />

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-[#525252]">
            Full name
          </label>
          <input
            id="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Alex Morgan"
            className="mt-1.5 h-11 w-full border-b border-[#8D8D8D] bg-[#F4F4F4] px-4 text-sm text-[#161616] outline-none transition placeholder:text-[#A8A8A8] focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F62FE]"
          />
        </div>

        <div>
          <label htmlFor="signup-email" className="block text-xs font-medium text-[#525252]">
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 h-11 w-full border-b border-[#8D8D8D] bg-[#F4F4F4] px-4 text-sm text-[#161616] outline-none transition placeholder:text-[#A8A8A8] focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F62FE]"
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="block text-xs font-medium text-[#525252]">
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimum 8 characters"
            className="mt-1.5 h-11 w-full border-b border-[#8D8D8D] bg-[#F4F4F4] px-4 text-sm text-[#161616] outline-none transition placeholder:text-[#A8A8A8] focus:outline-2 focus:-outline-offset-2 focus:outline-[#0F62FE]"
          />
        </div>

        {error ? (
          <p className="border-l-4 border-[#DA1E28] bg-[#FFF1F1] px-4 py-2.5 text-sm text-[#A2191F]">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-12 w-full items-center justify-between bg-[#0F62FE] px-5 text-sm font-medium text-white transition hover:bg-[#0353E9] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{isSubmitting ? "Creating account..." : "Create account"}</span>
          <span aria-hidden="true">→</span>
        </button>
      </form>

      <p className="mt-6 border-t border-[#E0E0E0] pt-5 text-sm text-[#525252]">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-[#0F62FE] hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
