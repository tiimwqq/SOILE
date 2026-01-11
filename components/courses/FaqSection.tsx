import { cn } from "@/lib/utils";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslations } from "next-intl";

interface FaqItem {
    id: string;
    question: string;
    answer: string;
}

interface FaqProps {
    heading?: string;
    description?: string;
    items?: FaqItem[];
    className?: string;
}

export function FaqSection({
    heading: propHeading,
    description: propDescription,
    items: propItems,
    className,
}: FaqProps) {
    const t = useTranslations('CoursesPage.FAQ');

    // Use default text if props are not provided
    const heading = propHeading ?? t('heading');
    const description = propDescription ?? t('description');

    const faqItems = [
        {
            id: "faq-1",
            question: t('items.faq-1.q'),
            answer: t('items.faq-1.a'),
        },
        {
            id: "faq-2",
            question: t('items.faq-2.q'),
            answer: t('items.faq-2.a'),
        },
        {
            id: "faq-3",
            question: t('items.faq-3.q'),
            answer: t('items.faq-3.a'),
        },
        {
            id: "faq-4",
            question: t('items.faq-4.q'),
            answer: t('items.faq-4.a'),
        },
        {
            id: "faq-5",
            question: t('items.faq-5.q'),
            answer: t('items.faq-5.a'),
        },
        {
            id: "faq-6",
            question: t('items.faq-6.q'),
            answer: t('items.faq-6.a'),
        },
    ];

    const items = propItems ?? faqItems;

    return (
        <section className={cn("py-24 bg-background px-4", className)}>
            <div className="container space-y-12 mx-auto">
                <div className="mx-auto flex flex-col text-left md:text-center">
                    <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                        {heading}
                    </h2>
                    <p className="text-muted-foreground text-lg">{description}</p>
                </div>
                <Accordion
                    type="single"
                    collapsible
                    className="mx-auto w-full max-w-5xl"
                >
                    {items.map((item) => (
                        <AccordionItem key={item.id} value={item.id}>
                            <AccordionTrigger className="text-left text-lg font-medium transition-all hover:no-underline hover:text-primary">
                                {item.question}
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="text-muted-foreground text-base leading-relaxed pb-4">
                                    {item.answer}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
