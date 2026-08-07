import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Write", href: "/write" },
]

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-tight text-foreground"
        >
          OmniLog<span className="text-foreground">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm uppercase tracking-widest text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/signin"
            className="hidden text-sm uppercase tracking-widest text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline sm:block"
          >
            Sign in
          </Link>
          <Button variant="default" render={<Link href="/signin" />}>
            Get Started
            <ArrowRight />
          </Button>
        </div>
      </div>
    </header>
  )
}
