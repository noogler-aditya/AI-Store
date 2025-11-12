import Link from 'next/link';
import { toolsData } from '../../../data/tools';
import { Metadata } from 'next';
import ToolCard from '../../../components/ToolCard';
// import BackButton from './BackButton'; // We will create this client component

// Define TypeScript interfaces
interface CategoryPageProps {
  params: {
    slug: string;
  };
}

interface Tool {
  id: string;
  name: string;
  icon: string;
  description: string;
  website: string;
  category: string;
  subcategory?: string;
  rating?: number;
  pricing?: string;
  tags?: string[];
  featured?: boolean;
}

// Helper function to convert URL slug to a proper name
function formatCategoryName(slug: string): string {
  const specialCases: { [key: string]: string } = {
    'image-generation': 'Image Generation',
    'meeting-notes': 'Meeting Notes',
    'workflow-automation': 'Workflow Automation',
    'knowledge-management': 'Knowledge Management',
    'video-generation': 'Video Generation',
    'data-visualization': 'Data Visualization',
  };
  if (specialCases[slug]) {
    return specialCases[slug];
  }
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Helper function to get tools (can be async if fetching from an API)
function getToolsByCategory(category: string): Tool[] {
  return toolsData.filter(
    tool => tool.category.toLowerCase() === category.toLowerCase()
  );
}

// ✅ Use generateMetadata to handle the page title and other metadata
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const categoryName = formatCategoryName(params.slug);
  return {
    title: `${categoryName} AI Tools - AI Toolkit Hub`,
    description: `Discover the best ${categoryName.toLowerCase()} AI tools.`,
  };
}

// ✅ The main page is now an async Server Component
export default async function CategoryPage({ params }: CategoryPageProps) {
  // Simulate a network delay to make the loading.tsx visible
  // await new Promise(resolve => setTimeout(resolve, 1500));

  // ✅ Fetch data directly inside the component
  const categoryName = formatCategoryName(params.slug);
  const tools = getToolsByCategory(categoryName);

  // If no tools are found, render a "not found" state
  if (tools.length === 0) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="max-w-md mx-auto text-center px-4">
          <h1 className="text-3xl font-bold text-gray-50 mb-4">
            Category Not Found
          </h1>
          <p className="text-gray-50 mb-8">
            The category you're looking for doesn't exist.
          </p>
          {/* ✅ Use a Link component for navigation */}
          <Link
            href="/"
            className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen relative">
      {/* Ambient background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/10 via-transparent to-cyan-950/10 pointer-events-none" />
      
      {/* Category Header */}
      <section className="category-header-animate pt-24 pb-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Premium Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-sm mb-8 font-medium">
            <Link
              href="/"
              className="flex items-center space-x-1.5 text-gray-400 hover:text-purple-400 transition-colors duration-200 group"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Home</span>
            </Link>
            <span className="text-gray-600">/</span>
            <span className="text-gray-50 font-semibold">{categoryName}</span>
          </nav>

          {/* Premium Category Title and Info */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-50 mb-6 tracking-tight leading-tight">
              {categoryName} <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">AI Tools</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-10 font-light tracking-wide leading-relaxed">
              Discover the best {categoryName.toLowerCase()} AI tools to enhance your workflow and productivity.
            </p>
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-gray-800/60 to-gray-900/60 backdrop-blur-xl rounded-full px-8 py-4 border border-gray-700/50 shadow-xl shadow-purple-500/10">
              <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full animate-pulse" />
              <span className="text-base font-semibold text-gray-200 tracking-wide">
                {tools.length} {tools.length === 1 ? 'tool' : 'tools'} available
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Tools Grid */}
      <section className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}