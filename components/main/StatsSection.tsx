'use client'

import React, { useEffect, useRef } from 'react'
import { toolsData } from '../../data/tools'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'

const AnimatedNumber = ({ value, suffix = '' }: { value: number, suffix?: string }) => {
    const ref = useRef<HTMLSpanElement>(null)
    const motionValue = useMotionValue(0)
    const springValue = useSpring(motionValue, { damping: 50, stiffness: 100 })
    const isInView = useInView(ref, { once: true, margin: "-50px" })

    useEffect(() => {
        if (isInView) {
            motionValue.set(value)
        }
    }, [isInView, value, motionValue])

    useEffect(() => {
        const unsubscribe = springValue.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = Math.floor(latest).toFixed(0) + suffix
            }
        })
        return () => unsubscribe()
    }, [springValue, suffix])

    return <span ref={ref} className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 font-sans" />
}

const StatsSection = () => {
    // Calculate real stats
    const toolsCount = toolsData.length
    const uniqueCategories = new Set(toolsData.map(tool => tool.category))
    const categoriesCount = uniqueCategories.size
    const upcomingToolsCount = 25 // Placeholder for upcoming tools

    const stats = [
        {
            label: "TOOLS",
            value: 100,
            suffix: "+"
        },
        {
            label: "CATEGORIES",
            value: categoriesCount,
            suffix: ""
        },
        {
            label: "UPCOMING TOOLS",
            value: upcomingToolsCount,
            suffix: "+"
        },
    ]

    return (
        <section className="w-full px-4 md:px-10 z-[20] relative mb-12">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative p-6 md:p-8 rounded-2xl bg-[#030014]/50 border border-white/10 backdrop-blur-md flex flex-col items-center justify-center gap-3 hover:border-cyan-500/30 transition-colors duration-300">

                                <div className="flex items-center justify-center">
                                    <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                                </div>

                                <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-50" />

                                <span className="text-sm md:text-base font-medium tracking-[0.2em] text-gray-400 uppercase text-center">
                                    {stat.label}
                                </span>

                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default StatsSection
