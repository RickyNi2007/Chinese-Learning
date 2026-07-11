import Link from "next/link";

const links = [
  { href: "/", label: "Dashboard", icon: "🏠" },
  { href: "/flashcards", label: "Flashcards", icon: "🃏" },
  { href: "/reader", label: "Reader", icon: "📖" },
  { href: "/shadowing", label: "Shadowing", icon: "🎧" },
  { href: "/tones", label: "Tones", icon: "🎵" },
];

export function Navigation() {
  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-red-600">
          <span className="text-2xl">中</span>
          <span className="hidden sm:inline">Chinese Learning</span>
        </Link>
        <nav className="flex gap-1 overflow-x-auto">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition hover:bg-red-50 hover:text-red-700 dark:text-zinc-300 dark:hover:bg-red-950/30 dark:hover:text-red-400"
            >
              <span className="sm:hidden">{link.icon}</span>
              <span className="hidden sm:inline">
                {link.icon} {link.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
