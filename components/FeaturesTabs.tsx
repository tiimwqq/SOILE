"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useTranslations } from "next-intl"

export default function FeaturesTabs() {
    const t = useTranslations('FeaturesTabs')

    const tabsData = [
        {
            value: "ielts",
            label: t('ielts.label'),
            headline: t('ielts.headline'),
            description: t('ielts.description'),
            image: "/ielts.jpg",
        },
        {
            value: "speaking",
            label: t('speaking.label'),
            headline: t('speaking.headline'),
            description: t('speaking.description'),
            image: "/speaking.jpg",
        },
        {
            value: "trips",
            label: t('trips.label'),
            headline: t('trips.headline'),
            description: t('trips.description'),
            image: "/trips.jpg",
        },
    ]
    return (
        <section className="py-20 md:py-32 bg-background px-4">
            <div className="container mx-auto max-w-8xl p-10 border rounded-4xl ">
                <Tabs defaultValue="ielts" className="w-full">

                    <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                        {/* Left Column: Text Content + Navigation */}
                        <div className="flex flex-col gap-8 order-1 w-full h-full justify-between">

                            {/* Tabs Navigation (Top on Mobile, Bottom on Desktop) */}
                            <div className="order-1 lg:order-2">
                                <TabsList>
                                    {tabsData.map((tab) => (
                                        <TabsTrigger key={tab.value} value={tab.value}>
                                            {tab.label}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                            </div>

                            {/* Text Content Area (Bottom on Mobile, Top on Desktop) */}
                            <div className="min-h-[200px] order-2 lg:order-1 relative">
                                <AnimatePresence mode="wait">
                                    {tabsData.map((tab) => (
                                        <TabsContent key={tab.value} value={tab.value} className="mt-0 outline-none block data-[state=inactive]:hidden">
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.3 }}
                                                className="flex flex-col gap-10 text-left"
                                            >
                                                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground ">
                                                    {tab.headline}
                                                </h2>
                                                <p className="text-lg text-muted-foreground leading-relaxed">
                                                    {tab.description}
                                                </p>
                                            </motion.div>
                                        </TabsContent>
                                    ))}
                                </AnimatePresence>
                            </div>

                        </div>

                        {/* Right Column: Image */}
                        <div className="order-2 w-full">
                            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-muted/20">
                                <AnimatePresence mode="wait">
                                    {tabsData.map((tab) => (
                                        <TabsContent key={tab.value} value={tab.value} className="mt-0 w-full h-full absolute inset-0 block data-[state=inactive]:hidden">
                                            <motion.div
                                                initial={{ opacity: 0, scale: 1.05 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.4 }}
                                                className="w-full h-full"
                                            >
                                                <Image
                                                    src={tab.image}
                                                    alt={tab.headline}
                                                    fill
                                                    className="object-cover"
                                                    sizes="(max-width: 768px) 100vw, 50vw"
                                                />
                                            </motion.div>
                                        </TabsContent>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>

                    </div>
                </Tabs>
            </div>
        </section>
    )
}
