"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface MemoryCardProps {
    src: string
    alt: string
    width: number
    height: number
    index: number
}

export function MemoryCard({ src, alt, width, height, index }: MemoryCardProps) {
    const duration = 0.5
    const delay = Math.random() * 0.2 // Small random delay for staggered effect

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "100px" }} // Trigger early
            transition={{ duration, delay, ease: "easeOut" }}
            className="mb-0 break-inside-avoid"
        >
            {/* THE FIX: Aspect Ratio Container */}
            <div
                className="relative w-full overflow-hidden bg-muted/20"
                style={{ aspectRatio: `${width} / ${height}` }}
            >
                <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover opacity-0 transition-opacity duration-700"
                    onLoadingComplete={(image) => image.classList.remove("opacity-0")}
                />
            </div>
        </motion.div>
    )
}
