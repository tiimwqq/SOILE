import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"

export function Footer() {
    const t = useTranslations('Footer')
    return (
        <footer className="w-full border-t bg-background">
            <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0 mx-auto px-4">
                <div className="flex flex-col items-center gap-4 md:flex-row md:gap-2 md:px-0">
                    <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        {t('rights').replace('Soile', `${new Date().getFullYear()} Soile`)}
                    </p>
                </div>
                <div className="flex flex-col items-center gap-4 md:flex-row">
                    <Link
                        href="https://www.instagram.com/soile.ekibastuz/"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium hover:underline underline-offset-4"
                    >
                        Instagram
                    </Link>
                    <span className="hidden md:inline text-muted-foreground">•</span>
                    <a
                        href="tel:+77052325954"
                        className="text-sm font-medium hover:underline underline-offset-4"
                    >
                        +7 (705) 232-59-54
                    </a>
                    <span className="hidden md:inline text-muted-foreground">•</span>
                    <p className="text-sm text-muted-foreground">
                        {t('location')}
                    </p>
                </div>
            </div>
        </footer>
    )
}
