import { Mail, MapPin, Phone, MessageCircle } from "lucide-react"
import { useTranslations } from "next-intl"

interface ContactGridProps {
    title?: string
    description?: string
    emailLabel?: string
    emailDescription?: string
    email?: string
    officeLabel?: string
    officeDescription?: string
    officeAddress?: string
    phoneLabel?: string
    phoneDescription?: string
    phone?: string
    chatLabel?: string
    chatDescription?: string
    chatLink?: string
}

export function ContactGrid({
    title,
    description,
    emailLabel,
    emailDescription,
    email = "hello@soile.kz",
    officeLabel,
    officeDescription,
    officeAddress,
    phoneLabel,
    phoneDescription,
    phone = "+7 (705) 123-45-67",
    chatLabel,
    chatDescription,
    chatLink = "Instagram: @soile.ekibastuz",
}: ContactGridProps) {
    const t = useTranslations('ContactsPage')

    // Use translations if props are not provided
    const _title = title ?? t('title')
    const _description = description ?? t('description')
    const _emailLabel = emailLabel ?? t('email.label')
    const _emailDescription = emailDescription ?? t('email.desc')
    const _officeLabel = officeLabel ?? t('office.label')
    const _officeDescription = officeDescription ?? t('office.desc')
    const _officeAddress = officeAddress ?? t('office.address')
    const _phoneLabel = phoneLabel ?? t('phone.label')
    const _phoneDescription = phoneDescription ?? t('phone.desc')
    const _chatLabel = chatLabel ?? t('chat.label')
    const _chatDescription = chatDescription ?? t('chat.desc')

    return (
        <section className="py-24">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="mb-14 max-w-2xl">
                    <h1 className="mb-6 text-3xl font-bold md:text-5xl lg:text-4xl">{_title}</h1>
                    <p className="text-muted-foreground lg:text-xl">{_description}</p>
                </div>
                <div className="grid gap-6 md:grid-cols-2 ">
                    <div className="rounded-lg border border p-6">
                        <div className="mb-3 flex size-12 flex-col items-center justify-center rounded-full bg-accent">
                            <Mail className="h-6 w-6" />
                        </div>
                        <h3 className="mb-2 text-xl font-medium">{_emailLabel}</h3>
                        <p className="mb-4 text-sm text-muted-foreground">{_emailDescription}</p>
                        <a href={`mailto:${email}`} className="font-semibold hover:underline">
                            {email}
                        </a>
                    </div>

                    <div className="rounded-lg border border p-6">
                        <div className="mb-3 flex size-12 flex-col items-center justify-center rounded-full bg-accent">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <h3 className="mb-2 text-xl font-medium">{_officeLabel}</h3>
                        <p className="mb-4 text-sm text-muted-foreground">{_officeDescription}</p>
                        <address className="not-italic font-semibold">{_officeAddress}</address>
                    </div>

                    <div className="rounded-lg border border p-6">
                        <div className="mb-3 flex size-12 flex-col items-center justify-center rounded-full bg-accent">
                            <Phone className="h-6 w-6" />
                        </div>
                        <h3 className="mb-2 text-xl font-medium">{_phoneLabel}</h3>
                        <p className="mb-4 text-sm text-muted-foreground">{_phoneDescription}</p>
                        <a href={`tel:${phone}`} className="font-semibold hover:underline">
                            {phone}
                        </a>
                    </div>

                    <div className="rounded-lg border border p-6">
                        <div className="mb-3 flex size-12 flex-col items-center justify-center rounded-full bg-accent">
                            <MessageCircle className="h-6 w-6" />
                        </div>
                        <h3 className="mb-2 text-xl font-medium">{_chatLabel}</h3>
                        <p className="mb-4 text-sm text-muted-foreground">{_chatDescription}</p>
                        <a
                            href="https://www.instagram.com/soile.ekibastuz/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold hover:underline"
                        >
                            {chatLink}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
