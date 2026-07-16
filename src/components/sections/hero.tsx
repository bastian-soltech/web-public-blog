import Image from "next/image";
import { Button } from "@/components/ui/button"


export default function Hero() {
  return (
    <section className="flex flex-col flex-1  bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-1 w-full max flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col  gap-6  sm:items-start sm:text-left">
          <h1 className="max-w-xl text-5xl font-bold  text-black dark:text-zinc-50">
           get everything out of your mind
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
           start writing to get all your thoughts out, read to gain new knowledge
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
         <Button variant="outline" className="mt-4 rounded-full    bg-black text-white">
                        Start reading
                      
                    </Button>
        </div>
      </div>
    </section>
  );
}
