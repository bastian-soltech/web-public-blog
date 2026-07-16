import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"


export default function NavBar(){
    return(
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur ">
            <div className=" container flex justify-around text-3xl">
            <Link href="/" >OmniLog</Link>
        <NavigationMenu className=" " >
  <NavigationMenuList>
    <NavigationMenuItem>
   <Link href="/">
                <NavigationMenuLink >
                  Home  
                </NavigationMenuLink>
              </Link>
    </NavigationMenuItem>
   
    <NavigationMenuItem>
   <Link href="/">
                <NavigationMenuLink >
                  Write
                </NavigationMenuLink>
              </Link>
    </NavigationMenuItem>
    <NavigationMenuItem>
   <Link href="/signin">
                <NavigationMenuLink >
                  Sign in
                </NavigationMenuLink>
              </Link>
    </NavigationMenuItem>
    <NavigationMenuItem>
   <Link href="/signin">
                <NavigationMenuLink >
                    <Button variant="outline" className="rounded-    bg-black text-white">
                        Get Started
                        <ArrowRight/>
                    </Button>
                </NavigationMenuLink>
              </Link>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
            </div>
        </header>
    )
}


