import { useTranslations } from "next-intl"

export default function MapSection() {
    const t = useTranslations('MapSection')
    return (
        <section className="container mx-auto px-4 py-12 md:py-20">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold tracking-tight mb-2">{t('title')}</h2>
                <p className="text-muted-foreground text-lg">{t('address')}</p>
            </div>
            <div className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg border bg-muted/20 relative">
                <iframe
                    src="https://yandex.ru/map-widget/v1/?ll=75.316981%2C51.726278&z=17&pt=75.316981%2C51.726278,pm2rdm"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    allowFullScreen={true}
                    style={{ position: 'relative' }}
                />
            </div>
        </section>
    );
}
