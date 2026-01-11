import Image from "next/image"
import StorySection from "@/components/about/StorySection"
import TeamSection from "@/components/about/TeamSection"

import { useTranslations } from "next-intl"

export default function AboutPage() {
    const t = useTranslations('AboutPage')
    return (
        <main>
            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <div className="w-full md:w-1/2">
                        <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-xl">
                            {/* Placeholder Image using external service as requested */}
                            <Image
                                src="/soile-team.jpg"
                                alt={t('title')}
                                fill
                                className="object-cover"
                                unoptimized // Required for placehold.co or similar if domains not configured
                            />
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        <h1 className="text-4xl font-bold tracking-tight mb-6">{t('title')}</h1>
                        <div className="prose prose-lg dark:prose-invert">
                            <p className="text-muted-foreground mb-5 text-lg">
                                {t('p1')}
                            </p>
                            <p className="text-muted-foreground mb-5 text-lg">
                                {t('p2')}
                            </p>
                            <p className="text-muted-foreground  text-lg">
                                {t('p3')}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <StorySection />
            <TeamSection />
        </main>
    )
}
