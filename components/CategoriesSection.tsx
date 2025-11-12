'use client'

import { Code, Palette, PenTool, BarChart3, GraduationCap, Bot, Presentation, Mail, Image, FileSpreadsheet, Calendar, Brain, Video, Zap } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toolsData } from '../data/tools'; // Assuming toolsData is correctly imported from '../data/toolss'

// 1. Define the base structure for the categories (without the dynamic count)
const baseCategories = [
    {
      icon: Bot,
      name: "Chatbots",
      color: "bg-blue-100 text-blue-600",
      popular: true
    },
    {
      icon: Presentation,
      name: "Presentation",
      color: "bg-purple-100 text-purple-600",
      popular: true
    },
    {
      icon: Code,
      name: "Coding",
      color: "bg-green-100 text-green-600",
      popular: true
    },
    {
      icon: Mail,
      name: "Email",
      color: "bg-red-100 text-red-600"
    },
    {
      icon: Image,
      name: "Image Generation",
      color: "bg-pink-100 text-pink-600",
      popular: true
    },
    {
      icon: FileSpreadsheet,
      name: "Spreadsheet",
      color: "bg-orange-100 text-orange-600"
    },
    {
      icon: GraduationCap,
      name: "Meeting Notes",
      color: "bg-indigo-100 text-indigo-600"
    },
    {
      icon: Zap,
      name: "Workflow Automation",
      color: "bg-teal-100 text-teal-600"
    },
    {
      icon: PenTool,
      name: "Writing",
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      icon: Calendar,
      name: "Scheduling",
      color: "bg-cyan-100 text-cyan-600"
    },
    {
      icon: Brain,
      name: "Knowledge Management",
      color: "bg-amber-100 text-amber-600"
    },
    {
      icon: Video,
      name: "Video Generation",
      color: "bg-rose-100 text-rose-600"
    },
    {
      icon: Palette,
      name: "Design",
      color: "bg-violet-100 text-violet-600"
    },
    {
      icon: BarChart3,
      name: "Data Visualization",
      color: "bg-lime-100 text-lime-600"
    }
];


export default function CategoriesSection() {
    const router = useRouter();

    // 2. Logic to calculate the exact tool count for each category
    const categoryCounts = toolsData.reduce((acc, tool) => {
        const categoryName = tool.category;
        acc[categoryName] = (acc[categoryName] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    // 3. Map over base categories and inject the dynamic count
    const categoriesWithExactCount = baseCategories.map(category => {
        const exactCount = categoryCounts[category.name] || 0;
        return {
            ...category,
            count: `${exactCount} tools` // Dynamically set the exact count
        };
    });

    const handleCategoryClick = (categoryName: string) => {
        const slug = categoryName.toLowerCase().replace(/\s+/g, '-')
        console.log('Navigating to slug: ' + slug)
        router.push(`/category/${slug}`)
    }

    return (
        <section className=" py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-50 mb-4">
                        Explore by Category
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Discover AI tools organized by your specific needs and industry
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {categoriesWithExactCount.map((category, index) => (
                        <div
                            key={index}
                            onClick={() => handleCategoryClick(category.name)}
                            className="card p-6 transition-transform duration-200 cursor-pointer group relative rounded-xl bg-white/10 backdrop-blur-md hover:scale-105"
                        >
                            {category.popular && (
                                <div className="absolute -top-2 -right-2 bg-accent text-gray-50 text-xs px-2 py-1 rounded-full font-medium">
                                    Popular
                                </div>
                            )}

                            <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                                <category.icon className="w-6 h-6" />
                            </div>

                            <h3 className="font-semibold text-gray-50 mb-2 transition-colors group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-cyan-500">
                                {category.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                                {category.count}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}