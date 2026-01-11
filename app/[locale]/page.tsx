
import { ArrowRight, BookOpen, Clock, Users, Trophy } from "lucide-react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import FeaturesTabs from "@/components/FeaturesTabs"
import ImpactSection from "@/components/ImpactSection"
import TestimonialsSection from "@/components/TestimonialsSection"
import MapSection from "@/components/MapSection"
import { Link } from "@/i18n/routing"
import { WavyBackground } from "@/components/ui/wavy-background"

import { useTranslations } from "next-intl"

export default function Home() {
  const t = useTranslations('HomePage')

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      {/* Hero Section */}

      <section className="container mx-auto px-4 py-12 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="flex flex-col items-start gap-6 text-left">
            <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
              {t('Hero.badge')}
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl text-foreground">
              {t('Hero.headline')}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              {t('Hero.subheadline')}
            </p>
            <div className="flex gap-4">
              <a href="https://api.whatsapp.com/send/?phone=77052325954&text&type=phone_number&app_absent=0&utm_source=ig" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-2">
                  {t('Hero.cta')} <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative w-full aspect-square lg:aspect-4/3 rounded-2xl overflow-hidden bg-muted/10">
            <Image
              src="/hero-girl.webp"
              alt="Студентка Soile"
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <ImpactSection />
      {/* Features Tabs Section */}
      <FeaturesTabs />

      <TestimonialsSection />
      <MapSection />

    </div>
  )
}
