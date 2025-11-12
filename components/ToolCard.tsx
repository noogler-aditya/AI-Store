'use client'

import { ExternalLink } from 'lucide-react';
import { getCategoryIcon } from '../utils/iconMapping';

interface ToolCardProps {
  tool: {
    id: string;
    name: string;
    icon: string;
    description: string;
    website: string;
    category: string;
    featured?: boolean;
  };
  index: number;
}

export default function ToolCard({ tool, index }: ToolCardProps) {
  const iconConfig = getCategoryIcon(tool.category);
  const IconComponent = iconConfig.icon;

  return (
    <a
      href={tool.website}
      target="_blank"
      rel="noopener noreferrer"
      className="tool-card-animate group relative cursor-pointer block"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Premium glassmorphic card */}
      <div className="relative h-full p-6 rounded-2xl bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-xl border border-gray-700/50 transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:border-purple-500/50 group-hover:shadow-2xl group-hover:shadow-purple-500/20">
        
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/10 group-hover:to-cyan-500/10 transition-all duration-500 pointer-events-none" />
        
        {/* Card content */}
        <div className="relative">
          {/* Header with icon and title */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-start space-x-4 flex-1 min-w-0">
              {/* Professional animated icon badge */}
              <div className={`relative flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg bg-gradient-to-br ${iconConfig.bgGradient} border border-gray-700/30 group-hover:scale-110 group-hover:rotate-3`}>
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${iconConfig.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
                <IconComponent className="w-7 h-7 text-white relative z-10" strokeWidth={2} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-lg text-gray-50 mb-1.5 tracking-wide transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 truncate">
                  {tool.name}
                </h3>
                {tool.featured && (
                  <span className="inline-block text-xs font-semibold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/30">
                    Featured
                  </span>
                )}
              </div>
            </div>
            
            {/* Arrow icon */}
            <ExternalLink className="flex-shrink-0 w-5 h-5 text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 ml-2" strokeWidth={2} />
          </div>
          
          {/* Description */}
          <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 font-light">
            {tool.description}
          </p>
        </div>
      </div>
    </a>
  );
}
