import { Link } from "@/i18n/routing";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

export default function TeamSection() {
    const t = useTranslations('AboutPage.TeamSection');

    const team = [
        {
            name: t('members.0.name'),
            role: t('roles.' + t('members.0.role')),
            image: "/team-1.png",
            className: "mt-0",
        },
        {
            name: t('members.1.name'),
            role: t('roles.' + t('members.1.role')),
            image: "/team-2.png",
            className: "md:mt-16",
        },
        {
            name: t('members.2.name'),
            role: t('roles.' + t('members.2.role')),
            image: "/team-3.png",
            className: "md:mt-32",
        },
        {
            name: t('members.3.name'),
            role: t('roles.' + t('members.3.role')),
            image: "/team-4.jpg",
            className: "mt-0",
        },
        {
            name: t('members.4.name'),
            role: t('roles.' + t('members.4.role')),
            image: "/team-5.jpg",
            className: "md:mt-16",
        },
        {
            name: t('members.5.name'),
            role: t('roles.' + t('members.5.role')),
            image: "/team-6.jpg",
            className: "md:mt-32",
        },
    ];

    return (
        <section className="py-24 bg-background text-foreground">
            <div className="container  px-4 mx-auto">
                {/* Header */}
                <div className="flex flex-col items-center mb-16">
                    <h2 className="text-5xl font-bold tracking-tight mb-6 mx-auto">{t('title')}</h2>
                    <p className="text-xl text-muted-foreground mb-6 mx-auto">{t('description')}</p>
                </div>

                {/* Staggered Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {team.map((member, index) => (
                        <div
                            key={index}
                            className={cn("flex flex-col", member.className)}
                        >
                            <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                                {/* 
                  Using unoptimized for placeholders if local images missing. 
                  Ideally these should be real images in public folder.
                */}
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover"
                                    unoptimized // Remove if using optimized images
                                />
                            </div>
                            <h3 className="text-lg font-bold mt-4">{member.name}</h3>
                            <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
