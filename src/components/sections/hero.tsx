import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="border-b bg-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:gap-16 md:py-32">
        <div className="flex flex-col items-start gap-6">
          <p className="flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
            <span className="h-px w-8 bg-foreground" aria-hidden="true" />
            A journal for your thoughts
          </p>
          <h1 className="font-heading text-5xl leading-tight font-bold text-foreground md:text-6xl">
            Get everything{" "}
            <em className="font-medium italic">out of your mind</em>
          </h1>
          <p className="max-w-md text-lg leading-8 text-muted-foreground">
            Start writing to get all your thoughts out. Read to gain new
            knowledge. OmniLog is where your mind gets a home.
          </p>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <Button variant="default" size="lg" render={<Link href="/" />}>
              Start reading
            </Button>
            <Button variant="outline" size="lg" render={<Link href="/write" />}>
              Start writing
            </Button>
          </div>
        </div>

        <figure className="md:pl-8">
          <Image
            src="https://picsum.photos/seed/omnilog-hero/900/1100?grayscale"
            alt="Writing on a notebook in natural light"
            width={900}
            height={1100}
            className="aspect-[4/5] w-full object-cover grayscale"
          />
          <figcaption className="mt-3 border-t pt-3 text-xs uppercase tracking-widest text-muted-foreground">
            Fig. 01 — A quiet place to think
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
