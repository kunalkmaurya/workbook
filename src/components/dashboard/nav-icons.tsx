function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 24 24">
      {children}
    </svg>
  );
}

export function NavIcon({ href }: { href: string }) {
  const path = href.replace("/dashboard", "");

  if (path === "" || path === "/finance" || path === "/gym" || path === "/work" || path === "/todos") {
    if (path === "/finance") {
      return <Svg><path d="M12 3v18M16.5 7.5A3.5 3.5 0 0 0 12 6a3.5 3.5 0 0 0 0 7 3.5 3.5 0 0 1 0 7 3.5 3.5 0 0 1-4.5-1.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></Svg>;
    }
    if (path === "/gym") {
      return <Svg><path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></Svg>;
    }
    if (path === "/work") {
      return <Svg><rect x="3" y="7" width="18" height="13" stroke="currentColor" strokeWidth="1.75" /><path d="M9 7V5h6v2" stroke="currentColor" strokeWidth="1.75" /></Svg>;
    }
    if (path === "/todos") {
      return <Svg><path d="M9 11l3 3 7-7M20 12v7H4V5h11" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></Svg>;
    }
    return <Svg><rect x="3" y="3" width="8" height="8" stroke="currentColor" strokeWidth="1.75" /><rect x="13" y="3" width="8" height="8" stroke="currentColor" strokeWidth="1.75" /><rect x="3" y="13" width="8" height="8" stroke="currentColor" strokeWidth="1.75" /><rect x="13" y="13" width="8" height="8" stroke="currentColor" strokeWidth="1.75" /></Svg>;
  }

  if (path.includes("budgets") || path.includes("progress")) {
    return <Svg><path d="M4 20h16M7 16v-5M12 16V7M17 16v-8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></Svg>;
  }
  if (path.includes("transactions") || path.includes("inbox")) {
    return <Svg><path d="M7 7h10M7 12h10M7 17h6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /><rect x="3" y="4" width="18" height="16" stroke="currentColor" strokeWidth="1.75" /></Svg>;
  }
  if (path.includes("subscriptions") || path.includes("waiting")) {
    return <Svg><path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /><path d="M18 3v4h-4M6 21v-4h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></Svg>;
  }
  if (path.includes("savings") || path.includes("recovery")) {
    return <Svg><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /></Svg>;
  }
  if (path.includes("insights") || path.includes("ai") || path.includes("coach") || path.includes("assistant") || path.includes("sorting")) {
    return <Svg><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /></Svg>;
  }
  if (path.includes("workouts")) {
    return <Svg><path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></Svg>;
  }
  if (path.includes("nutrition") || path.includes("errands")) {
    return <Svg><path d="M6 7h12l-1 13H7L6 7ZM9 7a3 3 0 0 1 6 0" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /></Svg>;
  }
  if (path.includes("projects") || path.includes("home")) {
    return <Svg><path d="M3 10l9-7 9 7v10H3V10Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /></Svg>;
  }
  if (path.includes("meetings") || path.includes("deadlines")) {
    return <Svg><rect x="3" y="5" width="18" height="16" stroke="currentColor" strokeWidth="1.75" /><path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.75" /></Svg>;
  }
  if (path.includes("notes")) {
    return <Svg><path d="M6 3h9l5 5v13H6V3ZM15 3v5h5" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" /></Svg>;
  }
  if (path === "/admin") {
    return <Svg><path d="M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4Z" stroke="currentColor" strokeWidth="1.75" /><circle cx="12" cy="11" r="2.2" stroke="currentColor" strokeWidth="1.75" /></Svg>;
  }
  if (path === "/profile") {
    return <Svg><circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.75" /><path d="M5 20a7 7 0 0 1 14 0" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></Svg>;
  }

  return <Svg><circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" /></Svg>;
}
