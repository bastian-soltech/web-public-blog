import Link from "next/link"

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Write", href: "/write" },
  { label: "Sign in", href: "/signin" },
]

const FOLLOW_LINKS = [
  { label: "X", href: "https://x.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "RSS", href: "/rss" },
]

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
          <div className="max-w-sm">
            <p className="font-heading text-xl font-bold tracking-tight text-foreground">
              OmniLog<span>.</span>
            </p>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              A journal for your thoughts. Write to get everything out of your
              mind, read to gain new knowledge.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-foreground">
              Explore
            </h3>
            <ul className="mt-4 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-foreground">
              Follow
            </h3>
            <ul className="mt-4 space-y-3">
              {FOLLOW_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t pt-6 text-xs uppercase tracking-widest text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} OmniLog. All rights reserved.</p>
          <p>Set in Playfair Display &amp; Noto Sans.</p>
        </div>
      </div>
    </footer>
  )
}
