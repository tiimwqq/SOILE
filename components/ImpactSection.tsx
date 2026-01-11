"use client"

import { Badge } from "@/components/ui/badge"
import { CirclePlus } from "lucide-react"
import Image from "next/image"
import { useTranslations } from "next-intl"

export default function ImpactSection() {
    const t = useTranslations('ImpactSection')

    return (
        <section className=" bg-background">
            <div className="container mx-auto px-4 ">
                <div className="flex flex-col gap-12">

                    {/* Section Header - Title Only */}
                    <div className="flex flex-col gap-6 max-w-3xl">
                        <Badge variant="outline" className="w-fit rounded-full px-4 py-1 border-muted-foreground/30">
                            {t('badge')}
                        </Badge>
                        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] ">
                            {t('title')}
                        </h2>
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">

                        {/* Left Column: Large Image */}
                        <div className="relative h-[500px] lg:h-auto min-h-[400px] rounded-2xl overflow-hidden border-2 border-muted group order-2 lg:order-1">

                            <Image
                                src="/about-stats.jpg"
                                alt="Soile Environment"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>

                        {/* Right Column: Intro Text + Stats Grid */}
                        <div className="flex flex-col gap-8 order-1 lg:order-2">

                            {/* Intro Text - Moved here */}
                            <p className="text-xl md:text-2xl text-muted-foreground ">
                                {t('description')}
                            </p>

                            {/* Stats Sub-grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                {/* Stat Box 1: Years */}
                                <div className="shadow-sm border p-6 md:p-8 rounded-2xl flex flex-col justify-between h-[180px]">
                                    <div className="flex justify-between flex-row-reverse items-end">
                                        <span className="text-muted-foreground text-sm">{t('stats.experience.label')}</span>
                                    </div>
                                    <div>
                                        <span className="text-4xl md:text-5xl font-semibold tracking-tight block mb-2">{t('stats.experience.value')}</span>
                                        <span className="text-muted-foreground">{t('stats.experience.description')}</span>
                                    </div>
                                </div>

                                {/* Stat Box 2: Graduates */}
                                <div className="shadow-sm border p-6 md:p-8 rounded-2xl flex flex-col justify-between h-[180px]">
                                    <div className="flex justify-between flex-row-reverse items-end">
                                        <span className="text-muted-foreground text-sm">{t('stats.graduates.label')}</span>
                                    </div>
                                    <div>
                                        <span className="text-4xl md:text-5xl font-semibold tracking-tight block mb-2">{t('stats.graduates.value')}</span>
                                        <span className="text-muted-foreground">{t('stats.graduates.description')}</span>
                                    </div>
                                </div>

                                {/* Stat Box 3: IELTS */}
                                <div className="shadow-sm border p-6 md:p-8 rounded-2xl flex flex-col justify-between h-[180px]">
                                    <div className="flex justify-between flex-row-reverse items-start">
                                        <span className="text-muted-foreground text-sm">{t('stats.result.label')}</span>
                                    </div>
                                    <p className="text-lg md:text-xl font-medium leading-tight mt-auto">
                                        {t('stats.result.description')}
                                    </p>
                                </div>

                                {/* Stat Box 4: Teachers */}
                                <div className="shadow-sm border  p-6 md:p-8 rounded-2xl flex flex-col justify-between h-[180px]">
                                    <div className="flex justify-between flex-row-reverse items-start">
                                        <span className="text-muted-foreground text-sm">{t('stats.team.label')}</span>
                                    </div>
                                    <p className="text-lg md:text-xl font-medium leading-tight mt-auto">
                                        {t('stats.team.description')}
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}
