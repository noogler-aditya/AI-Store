'use client'

import React, { useState, useRef, useEffect } from 'react'
import {
  Code, Palette, PenTool, BarChart3, GraduationCap, Bot,
  Presentation, Mail, Image, FileSpreadsheet, Calendar,
  Brain, Video, Zap, Music, Search, Workflow, Sparkles
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toolsData } from '../data/tools'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'

// 1. Define base categories with vibrant accent colors
const baseCategories = [
  { icon: Bot, name: "Chatbots", color: "from-blue-400 to-blue-600", shadow: "shadow-blue-500/20", popular: true },
  { icon: Presentation, name: "Presentation", color: "from-purple-400 to-purple-600", shadow: "shadow-purple-500/20", popular: true },
  { icon: Code, name: "Coding", color: "from-green-400 to-green-600", shadow: "shadow-green-500/20", popular: true },
  { icon: Mail, name: "Email", color: "from-red-400 to-red-600", shadow: "shadow-red-500/20" },
  { icon: Image, name: "Image Generation", color: "from-pink-400 to-pink-600", shadow: "shadow-pink-500/20", popular: true },
  { icon: FileSpreadsheet, name: "Spreadsheet", color: "from-orange-400 to-orange-600", shadow: "shadow-orange-500/20" },
  { icon: GraduationCap, name: "Meeting Notes", color: "from-indigo-400 to-indigo-600", shadow: "shadow-indigo-500/20" },
  { icon: Zap, name: "Workflow Automation", color: "from-teal-400 to-teal-600", shadow: "shadow-teal-500/20" },
  { icon: PenTool, name: "Writing", color: "from-emerald-400 to-emerald-600", shadow: "shadow-emerald-500/20" },
  { icon: Calendar, name: "Scheduling", color: "from-cyan-400 to-cyan-600", shadow: "shadow-cyan-500/20" },
  { icon: Brain, name: "Knowledge Management", color: "from-amber-400 to-amber-600", shadow: "shadow-amber-500/20" },
  { icon: Video, name: "Video Generation", color: "from-rose-400 to-rose-600", shadow: "shadow-rose-500/20" },
  { icon: Palette, name: "Design", color: "from-violet-400 to-violet-600", shadow: "shadow-violet-500/20" },
  { icon: BarChart3, name: "Data Visualization", color: "from-lime-400 to-lime-600", shadow: "shadow-lime-500/20" },
  { icon: Music, name: "Voice & Music", color: "from-fuchsia-400 to-fuchsia-600", shadow: "shadow-fuchsia-500/20" },
  { icon: Search, name: "Research", color: "from-sky-400 to-sky-600", shadow: "shadow-sky-500/20" }
]

const CategoryCard = ({ category, onClick, index }: { category: any, onClick: () => void, index: number }) => {
  const ref = useRef<HTMLDivElement>(null)

  // Magnetic & 3D Tilt Effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseX = useSpring(x, { stiffness: 150, damping: 15 })
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 })

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseXFromCenter = e.clientX - rect.left - width / 2
    const mouseYFromCenter = e.clientY - rect.top - height / 2
    x.set(mouseXFromCenter / width)
    y.set(mouseYFromCenter / height)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  // Count up animation for tools
  const count = parseInt(category.count) || 0
  const [displayCount, setDisplayCount] = useState(0)

  useEffect(() => {
    const duration = 1500
    const steps = 20
    const stepTime = duration / steps
    let current = 0
    const timer = setInterval(() => {
      current += Math.ceil(count / steps)
      if (current >= count) {
        setDisplayCount(count)
        clearInterval(timer)
      } else {
        setDisplayCount(current)
      }
    }, stepTime)
    return () => clearInterval(timer)
  }, [count])

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`
        relative group cursor-pointer
        bg-white/5 backdrop-blur-xl border border-white/10
        rounded-2xl p-6 h-full
        hover:shadow-2xl ${category.shadow} transition-shadow duration-500
        overflow-hidden
      `}
    >
      {/* Hover Ripple Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
      </div>



      <div className="relative z-10 flex flex-col items-center text-center h-full" style={{ transform: "translateZ(20px)" }}>
        {/* Icon Container */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className={`
            w-16 h-16 rounded-2xl mb-4
            bg-gradient-to-br ${category.color}
            flex items-center justify-center
            shadow-lg
            relative
          `}
        >
          <div className="absolute inset-0 bg-white/20 rounded-2xl animate-pulse" />
          <category.icon className="w-8 h-8 text-white relative z-10" />
        </motion.div>

        {/* Text Content */}
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
          {category.name}
        </h3>

        <div className="mt-auto">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-400 group-hover:bg-white/10 group-hover:text-white transition-colors">
            {displayCount} Tools
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function CategoriesSection() {
  const router = useRouter()

  // Calculate counts
  const categoryCounts = toolsData.reduce((acc, tool) => {
    const categoryName = tool.category
    acc[categoryName] = (acc[categoryName] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const categories = baseCategories.map(category => ({
    ...category,
    count: categoryCounts[category.name] || 0
  }))

  const handleCategoryClick = (categoryName: string) => {
    const slug = categoryName.toLowerCase()
      .replace(/ & /g, '-')
      .replace(/\s+/g, '-')
    router.push(`/category/${slug}`)
  }

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-[#030014]">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400"
          >
            Explore AI Tools
          </motion.h2>


        </div>

        {/* Grid Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
        >
          <AnimatePresence>
            {categories.map((category, index) => (
              <CategoryCard
                key={category.name}
                category={category}
                index={index}
                onClick={() => handleCategoryClick(category.name)}
              />
            ))}
          </AnimatePresence>
        </motion.div>


      </div>
    </section>
  )
}