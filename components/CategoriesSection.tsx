'use client'

import { useRouter } from 'next/navigation'
import { toolsData } from '../data/tools';
import { getCategoryIcon } from '../utils/iconMapping';

// Define the base structure for the categories (without the dynamic count)
const baseCategories = [
    { name: "Chatbots", popular: true },
    { name: "Presentation", popular: true },
    { name: "Coding", popular: true },
    { name: "Email" },
    { name: "Image Generation", popular: true },
    { name: "Spreadsheet" },
    { name: "Meeting Notes" },
    { name: "Workflow Automation" },
    { name: "Writing" },
    { name: "Scheduling" },
    { name: "Knowledge Management" },
    { name: "Video Generation" },
    { name: "Design" },
    { name: "Data Visualization" }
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
        <section className="py-24 relative">
            {/* Subtle gradient background overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/5 to-transparent pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Premium Section Header */}
                <div className="text-center mb-20">
                    <h2 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-6 tracking-tight leading-tight">
                        Explore by Category
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light tracking-wide leading-relaxed">
                        Discover AI tools organized by your specific needs and industry
                    </p>
                </div>

                {/* Premium Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                    {categoriesWithExactCount.map((category, index) => {
                        const iconConfig = getCategoryIcon(category.name);
                        const IconComponent = iconConfig.icon;
                        
                        return (
                            <div
                                key={index}
                                onClick={() => handleCategoryClick(category.name)}
                                className="category-card-animate group relative cursor-pointer"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                {/* Glassmorphic card with gradient border */}
                                <div className="relative h-full p-6 rounded-2xl bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-xl border border-gray-700/50 transition-all duration-500 ease-out group-hover:scale-[1.02] group-hover:border-purple-500/50 group-hover:shadow-2xl group-hover:shadow-purple-500/20">
                                    
                                    {/* Glow effect on hover */}
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:to-cyan-500/10 transition-all duration-500 pointer-events-none" />
                                    
                                    {/* Popular badge */}
                                    {category.popular && (
                                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg shadow-purple-500/50 animate-pulse-subtle">
                                            Popular
                                        </div>
                                    )}

                                    {/* Professional Icon Badge with gradient */}
                                    <div className={`relative w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg bg-gradient-to-br ${iconConfig.bgGradient} border border-gray-700/30`}>
                                        <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${iconConfig.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                                        <IconComponent className={`w-7 h-7 text-white relative z-10`} strokeWidth={2} />
                                    </div>

                                    {/* Category name with gradient on hover */}
                                    <h3 className="font-bold text-lg text-gray-50 mb-2 tracking-wide transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400">
                                        {category.name}
                                    </h3>

                                    {/* Tool count with subtle styling */}
                                    <p className="text-sm text-gray-500 font-medium tracking-wide">
                                        {category.count}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}