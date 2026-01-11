import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"
import { useTranslations } from "next-intl"

interface PricingItem {
    title: string
    price: string
    subtext: string
    features: string[]
    buttonText: string
    isPopular?: boolean
    buttonVariant: "default" | "outline" | "secondary"
}

export function PricingSection() {
    const t = useTranslations('CoursesPage.Pricing')

    const pricingData: PricingItem[] = [
        {
            title: t('general.title'),
            price: "20 000 ₸",
            subtext: t('general.subtext'),
            features: t.raw('general.features') as string[],
            buttonText: t('general.btn'),
            buttonVariant: "outline",
        },
        {
            title: t('pre_ielts.title'),
            price: "25 000 ₸",
            subtext: t('pre_ielts.subtext'),
            features: t.raw('pre_ielts.features') as string[],
            buttonText: t('pre_ielts.btn'),
            isPopular: true,
            buttonVariant: "default",
        },
        {
            title: t('ielts_profi.title'),
            price: "40 000 ₸",
            subtext: t('ielts_profi.subtext'),
            features: t.raw('ielts_profi.features') as string[],
            buttonText: t('ielts_profi.btn'),
            buttonVariant: "outline",
        },
    ]

    return (
        <section className="py-24">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="mb-12 space-y-4">
                    <Badge variant="secondary" className="rounded-full">
                        {t('badge')}
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tighter md:text-5xl">{t('title')}</h2>
                    <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                        {t('description')}
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {pricingData.map((plan) => (
                        <Card key={plan.title} className="flex flex-col relative overflow-hidden">
                            {/* Header */}
                            <CardHeader className="gap-2">
                                <CardTitle className="text-xl">{plan.title}</CardTitle>
                                <CardDescription>{plan.subtext}</CardDescription>
                            </CardHeader>

                            {/* Price */}
                            <CardContent>
                                <div className="mb-6 flex items-baseline gap-1">
                                    <span className="text-4xl font-bold">{plan.price}</span>
                                    <span className="text-muted-foreground">{t('month')}</span>
                                </div>

                                {/* Features */}
                                <div className="space-y-4">
                                    <p className="text-sm font-medium text-muted-foreground">{t('includes')}</p>
                                    <ul className="space-y-3">
                                        {plan.features.map((feature) => (
                                            <li key={feature} className="flex items-start gap-3 text-sm text-foreground/90">
                                                <Check className="h-5 w-5 shrink-0 text-primary" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </CardContent>

                            {/* Footer Button */}
                            <CardFooter className="mt-auto pt-6">
                                <a
                                    href="https://api.whatsapp.com/send/?phone=77052325954&text&type=phone_number&app_absent=0&utm_source=ig"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full"
                                >
                                    <Button
                                        className="w-full"
                                        size="lg"
                                        variant={plan.buttonVariant}
                                    >
                                        {plan.buttonText}
                                    </Button>
                                </a>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
