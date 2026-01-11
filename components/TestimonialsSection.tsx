import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { useTranslations } from "next-intl"

export default function TestimonialsSection() {
    const t = useTranslations('TestimonialsSection')
    const testimonials = [
        {
            quote: t('alina.quote'),
            name: t('alina.name'),
            designation: t('alina.designation'),
            src: "/review-4.jpg",
        },
        {
            quote: t('daniyar.quote'),
            name: t('daniyar.name'),
            designation: t('daniyar.designation'),
            src: "/review-2.jpg",
        },
        {
            quote: t('maxim.quote'),
            name: t('maxim.name'),
            designation: t('maxim.designation'),
            src: "/review-1.jpg",
        },
        {
            quote: t('ruslan.quote'),
            name: t('ruslan.name'),
            designation: t('ruslan.designation'),
            src: "/review-3.jpg",
        },
    ];
    return <AnimatedTestimonials testimonials={testimonials} autoplay={false} />;
}
