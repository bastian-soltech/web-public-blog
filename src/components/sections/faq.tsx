import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  {
    value: "is-money",
    question: "Does OmniLog cost money?",
    answer:
      "Of course not — we just want everyone to express their thoughts freely.",
  },
  {
    value: "is-free",
    question: "Is OmniLog free to create any blog?",
    answer: "Of course, you can create any blog freely.",
  },
  {
    value: "who-owns",
    question: "Who owns what I write?",
    answer:
      "You do. Your words stay yours, and your writing is only ever shown where you choose to publish it.",
  },
]

export default function Faq() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2">
        <div className="md:sticky md:top-28 md:self-start">
          <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
            FAQ
          </p>
          <h2 className="font-heading text-4xl leading-tight font-bold text-foreground md:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            A few answers before you start. Anything else? Write to us and
            we'll get back to you.
          </p>
        </div>

        <Accordion defaultValue={["is-money"]}>
          {FAQS.map((faq) => (
            <AccordionItem key={faq.value} value={faq.value}>
              <AccordionTrigger className="text-lg font-semibold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-7 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
