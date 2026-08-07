import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "Sign in — OmniLog",
  description: "Sign in to your OmniLog journal.",
}

export default function SignInPage() {
  return (
    <section className="border-b bg-background">
      <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-6xl md:grid-cols-2">
        {/* Form */}
        <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16">
          <div className="mx-auto w-full max-w-sm">
            <p className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
              <span className="h-px w-8 bg-foreground" aria-hidden="true" />
              Welcome back
            </p>

            <h1 className="mt-4 font-heading text-4xl font-bold leading-tight text-foreground">
              Sign in to{" "}
              <em className="font-medium italic">your journal</em>
            </h1>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Pick up where you left off. Your thoughts are waiting.
            </p>

            <form className="mt-10 flex flex-col gap-7">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="/signin/forgot"
                    className="text-xs uppercase tracking-widest text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    Forgot?
                  </Link>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  required
                />
              </div>

              <Button type="submit" size="lg" className="mt-2 w-full">
                Sign in
              </Button>
            </form>

            <div className="my-8 flex items-center gap-4">
              <Separator className="flex-1" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                or
              </span>
              <Separator className="flex-1" />
            </div>

            <Button variant="outline" size="lg" className="w-full" type="button">
              Continue with Google
            </Button>

            <p className="mt-8 text-center text-sm text-muted-foreground">
              No account yet?{" "}
              <Link
                href="/signup"
                className="text-foreground underline underline-offset-4 transition-colors hover:text-foreground/80"
              >
                Create one
              </Link>
            </p>
          </div>
        </div>

        {/* Visual — editorial, no gradient */}
        <aside className="relative hidden border-l bg-muted md:block">
          <Image
            src="https://picsum.photos/seed/omnilog-signin/900/1200?grayscale"
            alt="Open notebook on a wooden desk"
            fill
            className="object-cover grayscale"
            sizes="50vw"
            priority
          />
          <div className="absolute inset-x-0 bottom-0 border-t bg-background/90 p-6 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Fig. 02 — A quiet place to return to
            </p>
            <p className="mt-2 font-heading text-lg italic text-foreground">
              “The page remembers what the mind forgets.”
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}
