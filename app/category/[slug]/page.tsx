import Link from 'next/link';
import { toolsData } from '../../../data/tools';
import { Metadata } from 'next';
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
    <main className="min-h-screen">
      {/* Category Header */}
      <section className="category-header-animate pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
            <Link
              href="/"
              className="flex items-center space-x-1 text-gray-50"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Home</span>
            </Link>
            <span>/</span>
            <span className="text-gray-50 font-medium">{categoryName}</span>
          </nav>
          
          {/* ✅ Use the dedicated BackButton Client Component */}
          {/* <BackButton /> */}

          {/* Category Title and Info */}
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-50 mb-4">
              {categoryName} <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">AI Tools</span>
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Discover the best {categoryName.toLowerCase()} AI tools to enhance your workflow and productivity.
            </p>
            <div className="inline-flex items-center space-x-2 bg-gray-800 backdrop-blur-sm rounded-full px-6 py-3 border border-gray-200 shadow-sm">
              <span className="text-sm font-medium text-gray-200">
                {tools.length} {tools.length === 1 ? 'tool' : 'tools'} available
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tools.map((tool, index) => (
              // ✅ Convert the clickable div to an anchor <a> tag for external links
              <a
                key={tool.id}
                href={tool.website}
                target="_blank"
                rel="noopener noreferrer"
                className="card p-6 transition-transform duration-200 cursor-pointer group relative rounded-xl bg-white/10 backdrop-blur-md hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* ... The rest of your card's inner content ... */}
                <div className="relative flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-green-100 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300 shadow-sm">
                      {tool.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-50 bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-500 group-hover:to-cyan-500">
                        {tool.name}
                      </h3>
                      {/* ... other inner elements like featured tag ... */}
                    </div>
                  </div>
                  {/* ... arrow icon ... */}
                </div>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3">
                  {tool.description}
                </p>
                {/* ... other card metadata ... */}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}