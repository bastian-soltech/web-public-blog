import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const ARTICLES = [
  {
    title: "Writing to clear your head",
    category: "Journaling",
    description:
      "Putting thoughts on paper quiets the noise. A practical look at why the page always wins.",
    image: "https://picsum.photos/seed/omnilog-1/800/500?grayscale",
  },
  {
    title: "Reading to think differently",
    category: "Reading",
    description:
      "New knowledge reshapes old ideas. How regular reading builds the mental models you rely on.",
    image: "https://picsum.photos/seed/omnilog-2/800/500?grayscale",
  },
  {
    title: "Build a practice that sticks",
    category: "Habits",
    description:
      "Consistency beats intensity. Small rituals that keep you writing when motivation fades.",
    image: "https://picsum.photos/seed/omnilog-3/800/500?grayscale",
  },
]

export default function Benefit() {
  return (
    <section className="border-b bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
            Why OmniLog
          </p>
          <h2 className="font-heading text-4xl leading-tight font-bold text-foreground md:text-5xl">
            Pour out everything that's on your mind
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Three simple habits that turn scattered thoughts into a clear,
            written record of how you think.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {ARTICLES.map((article) => (
            <Card key={article.title} className="gap-0 shadow-none ring-foreground/10">
              <div className="overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  width={800}
                  height={500}
                  className="aspect-video w-full object-cover grayscale transition-transform duration-500 group-hover/card:scale-105"
                />
              </div>
              <CardHeader className="pt-6">
                <CardDescription className="mb-2 text-xs font-semibold uppercase tracking-widest">
                  {article.category}
                </CardDescription>
                <CardTitle>{article.title}</CardTitle>
                <CardDescription>{article.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button
                  variant="link"
                  render={<Link href="/write" />}
                  className="px-0 uppercase tracking-widest"
                >
                  Read more
                  <ArrowRight />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
