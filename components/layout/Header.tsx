"use client"

import * as React from "react"
import { Link } from "@/i18n/routing"
import { Menu } from "lucide-react"

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
} from "@/components/ui/sheet"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

import { useTranslations } from "next-intl"

export function Header() {
    const [isOpen, setIsOpen] = React.useState(false)
    const t = useTranslations('Navigation')

    const navItems = [
        { title: t('courses'), href: "/courses" },
        { title: t('about'), href: "/about" },
        { title: t('contacts'), href: "/contacts" },
        { title: t('memories'), href: "/memories" },
    ]

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center justify-between mx-auto px-4">
                {/* Logo */}
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <span className="text-xl font-bold">SOILE</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex md:flex-1">
                    <NavigationMenu>
                        <NavigationMenuList>
                            {navItems.map((item) => (
                                <NavigationMenuItem key={item.href}>
                                    <Link href={item.href} legacyBehavior passHref>
                                        <NavigationMenuLink>
                                            {item.title}
                                        </NavigationMenuLink>
                                    </Link>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/* CTA Button (Desktop) */}
                {/* Actions (Desktop) */}
                <div className="hidden md:flex items-center gap-4">
                    <LanguageSwitcher />
                    <a href="https://api.whatsapp.com/send/?phone=77052325954&text&type=phone_number&app_absent=0&utm_source=ig" target="_blank" rel="noopener noreferrer">
                        <Button>{t('cta')}</Button>
                    </a>
                </div>

                {/* Mobile Menu */}
                <div className="flex md:hidden">
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-10 w-10">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">{t('menu')}</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <SheetTitle>{t('menu')}</SheetTitle>
                            <div className="flex flex-col space-y-4 py-4">
                                <div className="flex justify-end">
                                    <LanguageSwitcher />
                                </div>
                                {navItems.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className="text-lg font-medium transition-colors hover:text-primary"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {item.title}
                                    </Link>
                                ))}
                                <a href="https://api.whatsapp.com/send/?phone=77052325954&text&type=phone_number&app_absent=0&utm_source=ig" target="_blank" rel="noopener noreferrer" className="w-full">
                                    <Button className="w-full" onClick={() => setIsOpen(false)}>{t('ctaMobile')}</Button>
                                </a>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    )
}
