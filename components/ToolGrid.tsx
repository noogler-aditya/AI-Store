'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Tool } from '../data/tools'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ExternalLink } from 'lucide-react'

interface ToolGridProps {
    initialTools: Tool[]
}

export default function ToolGrid({ initialTools }: ToolGridProps) {
    const [filter, setFilter] = useState<'All' | 'Free' | 'Freemium' | 'Paid'>('All')

    const filteredTools = initialTools.filter(tool => {
        if (filter === 'All') return true
        return tool.pricing === filter
    })

    const pricingColors = {
        Free: 'bg-green-500/20 text-green-300 border-green-500/30',
        Freemium: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
        Paid: 'bg-purple-500/20 text-purple-300 border-purple-500/30'
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {['All', 'Free', 'Freemium', 'Paid'].map((type) => (
                    <button
                        key={type}
                        onClick={() => setFilter(type as any)}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${filter === type
                                ? 'bg-white text-black border-white shadow-lg scale-105'
                                : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white'
                            }`}
                    >
                        {type}
                    </button>
                ))}
            </div>

            {/* Tools Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence mode="popLayout">
                    {filteredTools.map((tool, index) => (
                        <motion.a
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2, delay: index * 0.05 }}
                            key={tool.id}
                            href={tool.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="card p-6 cursor-pointer group relative rounded-xl bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300"
                        >
                            {/* Pricing Badge */}
                            <div className={`absolute top-4 right-4 px-2 py-1 rounded-md text-xs font-medium border ${pricingColors[tool.pricing] || pricingColors.Freemium}`}>
                                {tool.pricing || 'Freemium'}
                            </div>

                            {/* Featured Badge */}
                            {tool.featured && (
                                <div className="absolute -top-2 -left-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium shadow-lg z-10">
                                    Featured
                                </div>
                            )}

                            <div className="relative flex items-start justify-between mb-4 mt-2">
                                <div className="flex items-center space-x-3">
                                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center p-2 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-gray-100 overflow-hidden">
                                        <Image
                                            src={tool.logo || `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${tool.website}&size=128`}
                                            alt={`${tool.name} logo`}
                                            width={48}
                                            height={48}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-100 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-all">
                                            {tool.name}
                                        </h3>
                                        <div className="flex items-center space-x-1 mt-1">
                                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                            <span className="text-xs text-gray-400">{tool.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-2 h-10">
                                {tool.description}
                            </p>

                            <div className="flex items-center text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
                                <span>Visit Website</span>
                                <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </motion.a>
                    ))}
                </AnimatePresence>
            </div>

            {filteredTools.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-400 text-lg">No tools found with this filter.</p>
                    <button
                        onClick={() => setFilter('All')}
                        className="mt-4 text-purple-400 hover:text-purple-300 underline"
                    >
                        Clear filter
                    </button>
                </div>
            )}
        </div>
    )
}
