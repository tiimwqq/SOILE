import { MemoriesGrid } from "@/components/memories/MemoriesGrid"
import { useTranslations } from "next-intl"

export default function MemoriesPage() {
    const t = useTranslations('MemoriesPage')
    return (
        <div className="container px-4 md:px-6 py-12 mx-auto">
            <div className="mb-12 space-y-4 text-center">
                <h1 className=" text-3xl font-bold md:text-6xl ">{t('title')}</h1>
                <p className="max-w-[700px]  text-md text-muted-foreground md:text-xl text-center mx-auto">
                    {t('description')}
                </p>
            </div>
            <MemoriesGrid />
        </div>
    )
}
