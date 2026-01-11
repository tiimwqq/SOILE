import { Link } from "@/i18n/routing"
import Image from "next/image"
import { useTranslations } from "next-intl"

interface MemoryItem {
    id: string
    title: string
    subtitle: string
    image: string
    link: string
}

export function MemoriesGrid() {
    const t = useTranslations('MemoriesPage')

    const memoriesData: MemoryItem[] = [
        {
            id: "borovoe-2025",
            title: t('items.borovoe-2025.title'),
            subtitle: t('items.borovoe-2025.subtitle'),
            image: "/trips.jpg",
            link: "/memories/borovoe-2025",
        },
        {
            id: "london-2025",
            title: t('items.london-2025.title'),
            subtitle: t('items.london-2025.subtitle'),
            image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1000&auto=format&fit=crop",
            link: "/memories/london-2025",
        },
        {
            id: "cinema-club",
            title: t('items.cinema-club.title'),
            subtitle: t('items.cinema-club.subtitle'),
            image: "/speaking.jpg",
            link: "/memories/cinema-club",
        },
        {
            id: "england-2024",
            title: t('items.england-2024.title'),
            subtitle: t('items.england-2024.subtitle'),
            image: "https://images.unsplash.com/photo-1587978191773-ae3cd9e26501?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            link: "/memories/england-2024",
        },
        {
            id: "christmas-2024",
            title: t('items.christmas-2024.title'),
            subtitle: t('items.christmas-2024.subtitle'),
            image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=1000&auto=format&fit=crop",
            link: "/memories/christmas-2024",
        },
        {
            id: "debate-club",
            title: t('items.debate-club.title'),
            subtitle: t('items.debate-club.subtitle'),
            image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop",
            link: "/memories/debate-club",
        },
    ]

    return (
        <div className="grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-3">
            {memoriesData.map((item) => (
                <Link key={item.id} href={item.link} className="group relative aspect-[4/5] overflow-hidden rounded-none cursor-pointer">
                    {/* Image */}
                    <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-all duration-700 ease-in-out md:grayscale md:group-hover:scale-105 md:group-hover:grayscale-0"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500 opacity-100 md:opacity-0 md:group-hover:opacity-100" />

                    {/* Text Content */}
                    <div className="absolute bottom-0 left-0 p-8 w-full transition-all duration-500 ease-out translate-y-0 opacity-100 md:translate-y-10 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                        <h3 className="text-2xl font-bold text-white mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-300">{item.subtitle}</p>
                    </div>
                </Link>
            ))}
        </div>
    )
}
