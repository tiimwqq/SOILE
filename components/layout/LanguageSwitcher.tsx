"use client"

import { usePathname, useRouter } from "@/i18n/routing"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Globe } from "lucide-react"
import { useLocale } from "next-intl"

export function LanguageSwitcher() {
    const router = useRouter()
    const pathname = usePathname()
    const currentLocale = useLocale()

    const switchLocale = (newLocale: string) => {
        router.replace(pathname, { locale: newLocale })
    }

    const localeNames: Record<string, string> = {
        ru: "Русский",
        kk: "Қазақша",
        en: "English",
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Globe className="h-[1.2rem] w-[1.2rem]" />
                    <span className="sr-only">Toggle language</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => switchLocale("ru")}>
                    Русский {currentLocale === "ru" && "✓"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchLocale("kk")}>
                    Қазақша {currentLocale === "kk" && "✓"}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchLocale("en")}>
                    English {currentLocale === "en" && "✓"}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
