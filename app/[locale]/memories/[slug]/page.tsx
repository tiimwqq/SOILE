"use client"

import { MemoryCard } from "@/components/memories/MemoryCard"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { Link } from "@/i18n/routing"
import { useEffect, useState } from "react"
import { use } from "react"
import { useTranslations } from "next-intl"

interface Params {
    slug: string
}

export default function MemoryDetailsPage({ params }: { params: Promise<Params> }) {
    const { slug } = use(params)
    const t = useTranslations('MemoriesPage')
    const [isReady, setIsReady] = useState(false)

    // Format title from slug: "borovoe-2025" -> "Borovoe 2025"
    // Using translation if available, otherwise fallback to slug formatter
    // Note: To use dynamic key with type safety, we need to be careful.
    // Here we assume slug matches key. 
    // In a real app we might validate slug.

    // We try to get title from translations.
    // If it fails (returns key), we fallback to formatting slug.
    // However, t('items.' + slug + '.title') will throw or return key if not found depending on config.
    // Let's assume keys exist for valid slugs.

    // Since slug is dynamic, we can't be purely type-safe easily without casting or loose types.
    // @ts-ignore
    const title = t.has(`items.${slug}.title`) ? t(`items.${slug}.title`) : slug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")

    // Generate deterministic mock data
    const photos = Array.from({ length: 20 }).map((_, i) => {
        // Randomize aspect ratio: some tall, some wide, some square
        const width = 600;
        const height = [400, 600, 800, 1000][Math.floor(Math.random() * 4)];
        return {
            id: i,
            src: `https://picsum.photos/seed/${slug}-${i}/${width}/${height}`,
            width,
            height,
        }
    })

    // Skeleton placeholders not needed as much now due to robust aspect-ratio reservation, 
    // but kept simple if wanted.

    return (
        <div className="container px-4 md:px-6 py-12 mx-auto">
            {/* Header */}
            <div className="mb-12">
                <Link href="/memories">
                    <Button variant="ghost" className="mb-4 pl-0 hover:bg-transparent hover:text-primary">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        {t('back')}
                    </Button>
                </Link>
                <h1 className="text-3xl font-bold md:text-5xl">{title}</h1>
                <p className="mt-4 text-muted-foreground">
                    {t('gallery_desc')}
                </p>
            </div>

            {/* Real Masonry Gallery */}
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-0 space-y-0">
                {photos.map((photo, index) => (
                    <MemoryCard
                        key={photo.id}
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={`${title} photo ${index + 1}`}
                        index={index}
                    />
                ))}
            </div>
        </div>
    )
}
