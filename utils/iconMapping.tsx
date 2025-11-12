import { 
  Bot, 
  Presentation, 
  Code, 
  Mail, 
  Image as ImageIcon, 
  FileSpreadsheet, 
  GraduationCap, 
  Zap, 
  PenTool, 
  Calendar, 
  Brain, 
  Video, 
  Palette, 
  BarChart3,
  LucideIcon
} from 'lucide-react';

// Icon and color mapping for each category
export const categoryIconMap: Record<string, { 
  icon: LucideIcon; 
  gradient: string;
  bgGradient: string;
}> = {
  'Chatbots': {
    icon: Bot,
    gradient: 'from-blue-400 to-blue-600',
    bgGradient: 'from-blue-500/20 to-blue-600/20'
  },
  'Presentation': {
    icon: Presentation,
    gradient: 'from-purple-400 to-purple-600',
    bgGradient: 'from-purple-500/20 to-purple-600/20'
  },
  'Coding': {
    icon: Code,
    gradient: 'from-green-400 to-emerald-600',
    bgGradient: 'from-green-500/20 to-emerald-600/20'
  },
  'Email': {
    icon: Mail,
    gradient: 'from-red-400 to-rose-600',
    bgGradient: 'from-red-500/20 to-rose-600/20'
  },
  'Image Generation': {
    icon: ImageIcon,
    gradient: 'from-pink-400 to-pink-600',
    bgGradient: 'from-pink-500/20 to-pink-600/20'
  },
  'Spreadsheet': {
    icon: FileSpreadsheet,
    gradient: 'from-orange-400 to-orange-600',
    bgGradient: 'from-orange-500/20 to-orange-600/20'
  },
  'Meeting Notes': {
    icon: GraduationCap,
    gradient: 'from-indigo-400 to-indigo-600',
    bgGradient: 'from-indigo-500/20 to-indigo-600/20'
  },
  'Workflow Automation': {
    icon: Zap,
    gradient: 'from-teal-400 to-teal-600',
    bgGradient: 'from-teal-500/20 to-teal-600/20'
  },
  'Writing': {
    icon: PenTool,
    gradient: 'from-emerald-400 to-emerald-600',
    bgGradient: 'from-emerald-500/20 to-emerald-600/20'
  },
  'Scheduling': {
    icon: Calendar,
    gradient: 'from-cyan-400 to-cyan-600',
    bgGradient: 'from-cyan-500/20 to-cyan-600/20'
  },
  'Knowledge Management': {
    icon: Brain,
    gradient: 'from-amber-400 to-amber-600',
    bgGradient: 'from-amber-500/20 to-amber-600/20'
  },
  'Video Generation': {
    icon: Video,
    gradient: 'from-rose-400 to-rose-600',
    bgGradient: 'from-rose-500/20 to-rose-600/20'
  },
  'Design': {
    icon: Palette,
    gradient: 'from-violet-400 to-violet-600',
    bgGradient: 'from-violet-500/20 to-violet-600/20'
  },
  'Data Visualization': {
    icon: BarChart3,
    gradient: 'from-lime-400 to-lime-600',
    bgGradient: 'from-lime-500/20 to-lime-600/20'
  }
};

// Get icon configuration for a category
export const getCategoryIcon = (categoryName: string) => {
  return categoryIconMap[categoryName] || {
    icon: Bot,
    gradient: 'from-gray-400 to-gray-600',
    bgGradient: 'from-gray-500/20 to-gray-600/20'
  };
};
