import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

export default function StorySection() {
    const t = useTranslations('AboutPage.StorySection');

    // Construct stats array from translations
    const stats = [
        { value: t('stats.0.value'), label: t('stats.0.label') },
        { value: t('stats.1.value'), label: t('stats.1.label') },
        { value: t('stats.2.value'), label: t('stats.2.label') },
        { value: t('stats.3.value'), label: t('stats.3.label') },
    ];

    return (
        <section className="py-24 bg-background text-foreground">
            <div className="container md:max-w-5xl px-4 mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                        {t('title')}
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl">
                        {t('description')}
                    </p>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-b border-border mb-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col gap-2">
                            <span className="text-4xl md:text-5xl font-bold">{stat.value}</span>
                            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Narrative Section */}
                <div className="grid md:grid-cols-[1fr_2fr] gap-12">
                    <div>
                        <h3 className="text-2xl font-bold leading-tight">
                            {t('narrative.title')}
                        </h3>
                    </div>
                    <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                        <p>
                            {t('narrative.p1')}
                        </p>
                        <p>
                            {t('narrative.p2')}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
