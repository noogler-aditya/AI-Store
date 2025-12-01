export interface Tool {
  id: string
  name: string
  description: string
  website: string
  category: string
  subcategory?: string
  rating?: number
  tags?: string[]
  featured?: boolean
  logo?: string
  pricing: 'Free' | 'Freemium' | 'Paid'
}

export const toolsData: Tool[] = [
  // AI CHATBOTS
  {
    id: '1',
    name: 'ChatGPT',
    description: 'Advanced conversational AI for writing, coding, and problem-solving',
    website: 'https://chat.openai.com',
    category: 'Chatbots',
    rating: 4.7,
    featured: true,
    pricing: 'Freemium'
  },
  {
    id: '2',
    name: 'Claude',
    description: 'AI assistant by Anthropic for helpful, harmless, and honest conversations',
    website: 'https://claude.ai',
    category: 'Chatbots',
    rating: 4.6
    ,
    pricing: 'Freemium'
  },
  {
    id: '3',
    name: 'DeepSeek',
    description: 'Advanced AI model for complex reasoning and problem-solving',
    website: 'https://deepseek.com',
    category: 'Chatbots',
    rating: 4.3
    ,
    pricing: 'Free'
  },
  {
    id: '4',
    name: 'Gemini',
    description: 'Google\'s multimodal AI assistant for text, code, and creative tasks',
    website: 'https://gemini.google.com',
    category: 'Chatbots',
    rating: 4.5
    ,
    pricing: 'Freemium'
  },
  {
    id: '5',
    name: 'Grok',
    description: 'X\'s AI chatbot with real-time information and witty personality',
    website: 'https://grok.x.ai',
    category: 'Chatbots',
    rating: 4.2
    ,
    pricing: 'Paid'
  },
  {
    id: '6',
    name: 'Meta AI',
    description: 'Meta\'s AI assistant integrated across Facebook, Instagram, and WhatsApp',
    website: 'https://ai.meta.com',
    category: 'Chatbots',
    rating: 4.3
    ,
    pricing: 'Free'
  },
  {
    id: '7',
    name: 'MS Copilot',
    description: 'Microsoft\'s AI assistant integrated into Windows and Office suite',
    website: 'https://copilot.microsoft.com',
    category: 'Chatbots',
    rating: 4.4
    ,
    pricing: 'Freemium'
  },
  {
    id: '8',
    name: 'Perplexity',
    description: 'AI-powered search engine that provides accurate answers with sources',
    website: 'https://perplexity.ai',
    category: 'Chatbots',
    rating: 4.8
    ,
    pricing: 'Freemium'
  },

  // AI PRESENTATION
  {
    id: '9',
    name: 'Beautiful.AI',
    description: 'AI-powered presentation maker with smart design suggestions',
    website: 'https://beautiful.ai',
    category: 'Presentation',
    rating: 4.5
    ,
    pricing: 'Paid'
  },
  {
    id: '10',
    name: 'Gamma',
    description: 'Create presentations, documents, and websites with AI assistance',
    website: 'https://gamma.app',
    category: 'Presentation',
    rating: 4.7,
    featured: true
    ,
    pricing: 'Freemium'
  },
  {
    id: '11',
    name: 'Pitch',
    description: 'Collaborative presentation software with AI-powered templates',
    website: 'https://pitch.com',
    category: 'Presentation',
    rating: 4.3
    ,
    pricing: 'Freemium'
  },
  {
    id: '12',
    name: 'Plus',
    description: 'AI presentation tool for creating engaging slides automatically',
    website: 'https://plus.ai',
    category: 'Presentation',
    rating: 4.1
    ,
    pricing: 'Freemium'
  },
  {
    id: '13',
    name: 'PopAI',
    description: 'AI-powered presentation creator with interactive elements',
    website: 'https://popai.pro',
    category: 'Presentation',
    rating: 4.0
    ,
    pricing: 'Freemium'
  },
  {
    id: '14',
    name: 'Presentations.AI',
    description: 'Transform ideas into professional presentations using AI',
    website: 'https://presentations.ai',
    category: 'Presentation',
    rating: 3.9,
    logo: 'https://icon.horse/icon/presentations.ai'
    ,
    pricing: 'Freemium'
  },
  {
    id: '15',
    name: 'Slidesgo',
    description: 'AI-enhanced presentation templates and design tools',
    website: 'https://slidesgo.com',
    category: 'Presentation',
    rating: 4.4
    ,
    pricing: 'Freemium'
  },
  {
    id: '16',
    name: 'Tome',
    description: 'AI storytelling format for presentations and documents',
    website: 'https://tome.app',
    category: 'Presentation',
    rating: 4.4
    ,
    pricing: 'Freemium'
  },
  {
    id: '104',
    name: 'Decktopus',
    description: 'World\'s #1 AI presentation generator for professional slides',
    website: 'https://decktopus.com',
    category: 'Presentation',
    rating: 4.6,
    logo: 'https://icon.horse/icon/decktopus.com',
    pricing: 'Freemium'
  },

  // AI CODING ASSISTANCE
  {
    id: '17',
    name: 'AskCodi',
    description: 'AI coding assistant for faster development and debugging',
    website: 'https://askcodi.com',
    category: 'Coding',
    rating: 4.1
    ,
    pricing: 'Freemium'
  },
  {
    id: '19',
    name: 'Cursor',
    description: 'AI-first code editor built for pair programming with AI',
    website: 'https://cursor.sh',
    category: 'Coding',
    rating: 4.8,
    featured: true
    ,
    pricing: 'Freemium'
  },
  {
    id: '20',
    name: 'GitHub Copilot',
    description: 'AI pair programmer that helps you write code faster',
    website: 'https://github.com/features/copilot',
    category: 'Coding',
    rating: 4.6
    ,
    pricing: 'Paid'
  },
  {
    id: '21',
    name: 'Replit',
    description: 'Online IDE with AI-powered coding assistance and collaboration',
    website: 'https://replit.com',
    category: 'Coding',
    rating: 4.3
    ,
    pricing: 'Freemium'
  },
  {
    id: '22',
    name: 'Sublime',
    description: 'Advanced text editor with AI-enhanced coding features',
    website: 'https://sublimetext.com',
    category: 'Coding',
    rating: 4.2
    ,
    pricing: 'Paid'
  },

  // AI EMAIL ASSISTANCE
  {
    id: '23',
    name: 'Clippit.AI',
    description: 'AI email assistant for writing and managing communications',
    website: 'https://clippit.ai',
    category: 'Email',
    rating: 4.0
    ,
    pricing: 'Freemium'
  },
  {
    id: '24',
    name: 'Floify',
    description: 'AI-powered email automation and customer communication',
    website: 'https://floify.com',
    category: 'Email',
    rating: 3.9
    ,
    pricing: 'Paid'
  },
  {
    id: '25',
    name: 'Mailmeteor',
    description: 'AI-enhanced email marketing and mail merge tool',
    website: 'https://mailmeteor.com',
    category: 'Email',
    rating: 4.2
    ,
    pricing: 'Freemium'
  },
  {
    id: '26',
    name: 'SaneBox',
    description: 'AI email organizer that prioritizes important messages',
    website: 'https://sanebox.com',
    category: 'Email',
    rating: 4.6
    ,
    pricing: 'Paid'
  },
  {
    id: '27',
    name: 'Superhuman',
    description: 'AI-powered email client for blazingly fast email management',
    website: 'https://superhuman.com',
    category: 'Email',
    rating: 4.7
    ,
    pricing: 'Paid'
  },

  // AI IMAGE GENERATION
  {
    id: '28',
    name: 'Adobe Firefly',
    description: 'Creative generative AI for images, text effects, and design',
    website: 'https://firefly.adobe.com',
    category: 'Image Generation',
    rating: 4.5
    ,
    pricing: 'Freemium'
  },
  {
    id: '29',
    name: 'DALL-E',
    description: 'OpenAI\'s image generator that creates images from text descriptions',
    website: 'https://openai.com/dall-e-2',
    category: 'Image Generation',
    rating: 4.5
    ,
    pricing: 'Paid'
  },
  {
    id: '30',
    name: 'FLUX.1',
    description: 'Advanced AI image generation model with high-quality outputs',
    website: 'https://flux.ai',
    category: 'Image Generation',
    rating: 4.4
    ,
    pricing: 'Free'
  },
  {
    id: '31',
    name: 'Ideogram',
    description: 'AI image generator specializing in text-to-image creation',
    website: 'https://ideogram.ai',
    category: 'Image Generation',
    rating: 4.2
    ,
    pricing: 'Freemium'
  },
  {
    id: '32',
    name: 'Midjourney',
    description: 'AI art generator creating stunning images from text prompts',
    website: 'https://midjourney.com',
    category: 'Image Generation',
    rating: 4.7,
    featured: true
    ,
    pricing: 'Paid'
  },
  {
    id: '33',
    name: 'Recraft',
    description: 'AI design tool for creating vector art and illustrations',
    website: 'https://recraft.ai',
    category: 'Image Generation',
    rating: 4.1
    ,
    pricing: 'Freemium'
  },
  {
    id: '34',
    name: 'StableDiffusion',
    description: 'Open-source AI image generation with customizable models',
    website: 'https://stability.ai',
    category: 'Image Generation',
    rating: 4.3
    ,
    pricing: 'Free'
  },
  {
    id: '105',
    name: 'Leonardo.ai',
    description: 'Advanced AI image generation platform for high-quality creative assets',
    website: 'https://leonardo.ai',
    category: 'Image Generation',
    rating: 4.7,
    logo: 'https://icon.horse/icon/leonardo.ai',
    pricing: 'Freemium'
  },


  // AI SPREADSHEET
  {
    id: '35',
    name: 'Bricks',
    description: 'AI-powered spreadsheet that creates visuals from your data',
    website: 'https://bricks.co',
    category: 'Spreadsheet',
    rating: 4.2
    ,
    pricing: 'Freemium'
  },
  {
    id: '36',
    name: 'Formula Bot',
    description: 'AI assistant for Excel and Google Sheets formula generation',
    website: 'https://formulabot.com',
    category: 'Spreadsheet',
    rating: 4.0
    ,
    pricing: 'Freemium'
  },
  {
    id: '37',
    name: 'SheetGPT',
    description: 'Bring ChatGPT functions directly into Google Sheets',
    website: 'https://sheetgpt.ai',
    category: 'Spreadsheet',
    rating: 3.9,
    logo: 'https://icon.horse/icon/sheetgpt.ai'
    ,
    pricing: 'Freemium'
  },
  {
    id: '38',
    name: 'Rows AI',
    description: 'Next-generation spreadsheet with built-in AI capabilities',
    website: 'https://rows.com',
    category: 'Spreadsheet',
    rating: 4.1
    ,
    pricing: 'Freemium'
  },
  {
    id: '39',
    name: 'SheetAI',
    description: 'AI-powered Google Sheets add-on for data analysis',
    website: 'https://sheetai.app',
    category: 'Spreadsheet',
    rating: 3.8
    ,
    pricing: 'Freemium'
  },

  // AI MEETING NOTES
  {
    id: '40',
    name: 'Airgram',
    description: 'AI meeting assistant for recording, transcribing, and summarizing',
    website: 'https://airgram.io',
    category: 'Meeting Notes',
    rating: 4.1,
    logo: 'https://logo.clearbit.com/airgram.io'
    ,
    pricing: 'Freemium'
  },
  {
    id: '41',
    name: 'Equal Time',
    description: 'AI-powered meeting analytics and participation tracking',
    website: 'https://equaltime.io',
    category: 'Meeting Notes',
    rating: 3.9
    ,
    pricing: 'Freemium'
  },
  {
    id: '42',
    name: 'Fireflies',
    description: 'AI meeting recorder and note-taker for video conferences',
    website: 'https://fireflies.ai',
    category: 'Meeting Notes',
    rating: 4.3
    ,
    pricing: 'Freemium'
  },
  {
    id: '43',
    name: 'Fellow.App',
    description: 'AI meeting management with agendas, notes, and action items',
    website: 'https://fellow.app',
    category: 'Meeting Notes',
    rating: 4.2
    ,
    pricing: 'Freemium'
  },
  {
    id: '44',
    name: 'Grain',
    description: 'AI-powered conversation analytics and meeting insights',
    website: 'https://grain.co',
    category: 'Meeting Notes',
    rating: 4.0
    ,
    pricing: 'Freemium'
  },
  {
    id: '45',
    name: 'Krisp',
    description: 'AI noise cancellation and meeting transcription tool',
    website: 'https://krisp.ai',
    category: 'Meeting Notes',
    rating: 4.4
    ,
    pricing: 'Freemium'
  },
  {
    id: '46',
    name: 'Otter',
    description: 'AI meeting transcription and collaboration platform',
    website: 'https://otter.ai',
    category: 'Meeting Notes',
    rating: 4.5,
    featured: true
    ,
    pricing: 'Freemium'
  },

  // AI WORKFLOW AUTOMATION
  {
    id: '47',
    name: 'Integromat',
    description: 'Advanced automation platform with AI-powered workflows',
    website: 'https://integromat.com',
    category: 'Workflow Automation',
    rating: 4.2
    ,
    pricing: 'Freemium'
  },
  {
    id: '48',
    name: 'Make',
    description: 'Visual automation platform for connecting apps and services',
    website: 'https://make.com',
    category: 'Workflow Automation',
    rating: 4.3
    ,
    pricing: 'Freemium'
  },
  {
    id: '49',
    name: 'Monday.com',
    description: 'Work management platform with AI-powered automation',
    website: 'https://monday.com',
    category: 'Workflow Automation',
    rating: 4.1
    ,
    pricing: 'Freemium'
  },
  {
    id: '50',
    name: 'N8n',
    description: 'Open-source workflow automation with AI integrations',
    website: 'https://n8n.io',
    category: 'Workflow Automation',
    rating: 4.0
    ,
    pricing: 'Freemium'
  },
  {
    id: '51',
    name: 'Zapier',
    description: 'Automation platform connecting 5000+ apps with AI features',
    website: 'https://zapier.com',
    category: 'Workflow Automation',
    rating: 4.4
    ,
    pricing: 'Freemium'
  },

  // AI WRITING GENERATION
  {
    id: '52',
    name: 'Copy.AI',
    description: 'AI copywriter for marketing content and creative writing',
    website: 'https://copy.ai',
    category: 'Writing',
    rating: 4.2
    ,
    pricing: 'Freemium'
  },
  {
    id: '53',
    name: 'Grammarly',
    description: 'AI writing assistant for grammar, style, and clarity',
    website: 'https://grammarly.com',
    category: 'Writing',
    rating: 4.5,
    featured: true
    ,
    pricing: 'Freemium'
  },
  {
    id: '54',
    name: 'Jasper',
    description: 'AI content platform for enterprise marketing teams',
    website: 'https://jasper.ai',
    category: 'Writing',
    rating: 4.4
    ,
    pricing: 'Paid'
  },
  {
    id: '55',
    name: 'JotBot',
    description: 'AI writing assistant that mimics your personal style',
    website: 'https://jotbot.ai',
    category: 'Writing',
    rating: 4.0,
    logo: 'https://icon.horse/icon/jotbot.ai'
    ,
    pricing: 'Freemium'
  },
  {
    id: '56',
    name: 'Quillbot',
    description: 'AI paraphrasing and writing enhancement tool',
    website: 'https://quillbot.com',
    category: 'Writing',
    rating: 4.1
    ,
    pricing: 'Freemium'
  },
  {
    id: '57',
    name: 'Quillow',
    description: 'AI-powered long-form content creation and editing',
    website: 'https://quillow.me',
    category: 'Writing',
    rating: 3.9,
    logo: 'https://icon.horse/icon/quillow.me'
    ,
    pricing: 'Freemium'
  },
  {
    id: '58',
    name: 'Rytr',
    description: 'AI writing assistant for blogs, emails, and ad copy',
    website: 'https://rytr.me',
    category: 'Writing',
    rating: 4.2
    ,
    pricing: 'Freemium'
  },
  {
    id: '59',
    name: 'Sudowrite',
    description: 'AI writing partner for creative fiction and storytelling',
    website: 'https://sudowrite.com',
    category: 'Writing',
    rating: 4.5
    ,
    pricing: 'Paid'
  },
  {
    id: '60',
    name: 'Writesonic',
    description: 'AI content creation platform for marketing and SEO',
    website: 'https://writesonic.com',
    category: 'Writing',
    rating: 4.4
    ,
    pricing: 'Freemium'
  },

  // AI SCHEDULING
  {
    id: '61',
    name: 'Calendly',
    description: 'AI-enhanced scheduling and appointment booking platform',
    website: 'https://calendly.com',
    category: 'Scheduling',
    rating: 4.3
    ,
    pricing: 'Freemium'
  },
  {
    id: '62',
    name: 'Clockwise',
    description: 'AI-powered focus time and calendar optimization',
    website: 'https://getclockwise.com',
    category: 'Scheduling',
    rating: 4.1,
    logo: 'https://logo.clearbit.com/getclockwise.com'
    ,
    pricing: 'Freemium'
  },
  {
    id: '63',
    name: 'Motion',
    description: 'AI calendar that automatically plans your perfect day',
    website: 'https://motion.com',
    category: 'Scheduling',
    rating: 4.5
    ,
    pricing: 'Paid'
  },
  {
    id: '64',
    name: 'Reclaim.AI',
    description: 'AI scheduling assistant for defending focus time',
    website: 'https://reclaim.ai',
    category: 'Scheduling',
    rating: 4.0
    ,
    pricing: 'Freemium'
  },
  {
    id: '65',
    name: 'Taskade',
    description: 'AI-powered project management and team collaboration',
    website: 'https://taskade.com',
    category: 'Scheduling',
    rating: 4.5
    ,
    pricing: 'Freemium'
  },
  {
    id: '66',
    name: 'Trevor AI',
    description: 'AI time-blocking and productivity planning assistant',
    website: 'https://trevorai.com',
    category: 'Scheduling',
    rating: 3.8,
    logo: 'https://logo.clearbit.com/trevorai.com'
    ,
    pricing: 'Freemium'
  },

  // AI KNOWLEDGE MANAGEMENT
  {
    id: '67',
    name: 'Mem',
    description: 'AI-powered note-taking with automatic organization',
    website: 'https://mem.ai',
    category: 'Knowledge Management',
    rating: 4.3
    ,
    pricing: 'Freemium'
  },
  {
    id: '68',
    name: 'Notion',
    description: 'All-in-one workspace with AI writing and organization features',
    website: 'https://notion.so',
    category: 'Knowledge Management',
    rating: 4.4,
    featured: true
    ,
    pricing: 'Freemium'
  },
  {
    id: '69',
    name: 'Tettra',
    description: 'AI-powered team knowledge base and documentation',
    website: 'https://tettra.com',
    category: 'Knowledge Management',
    rating: 3.9
    ,
    pricing: 'Freemium'
  },

  // AI VIDEO GENERATION
  {
    id: '70',
    name: 'Descript',
    description: 'AI video editing with text-based editing and voice cloning',
    website: 'https://descript.com',
    category: 'Video Generation',
    rating: 4.6
    ,
    pricing: 'Freemium'
  },
  {
    id: '71',
    name: 'Heygen AI',
    description: 'AI avatar video generator with realistic human presenters',
    website: 'https://heygen.com',
    category: 'Video Generation',
    rating: 4.2
    ,
    pricing: 'Freemium'
  },
  {
    id: '72',
    name: 'InVideo AI',
    description: 'AI video creation platform with templates and automation',
    website: 'https://invideo.io',
    category: 'Video Generation',
    rating: 4.1
    ,
    pricing: 'Freemium'
  },
  {
    id: '73',
    name: 'Kling',
    description: 'AI video generation from text prompts and images',
    website: 'https://klingai.com',
    category: 'Video Generation',
    rating: 4.0,
    logo: 'https://icon.horse/icon/klingai.com'
    ,
    pricing: 'Freemium'
  },
  {
    id: '74',
    name: 'Krea AI',
    description: 'AI creative suite for generating videos and images',
    website: 'https://krea.ai',
    category: 'Video Generation',
    rating: 3.9
    ,
    pricing: 'Freemium'
  },
  {
    id: '75',
    name: 'LTX Studio',
    description: 'AI filmmaking platform for complete video production',
    website: 'https://ltxstudio.ai',
    category: 'Video Generation',
    rating: 3.8
    ,
    pricing: 'Free'
  },
  {
    id: '76',
    name: 'Luma AI',
    description: '3D AI video generation and neural rendering platform',
    website: 'https://lumalabs.ai',
    category: 'Video Generation',
    rating: 4.1
    ,
    pricing: 'Freemium'
  },
  {
    id: '77',
    name: 'Pika AI',
    description: 'AI video generator creating videos from text and images',
    website: 'https://pika.art',
    category: 'Video Generation',
    rating: 4.0
    ,
    pricing: 'Freemium'
  },
  {
    id: '78',
    name: 'Runway',
    description: 'AI video editing and generation platform for creators',
    website: 'https://runwayml.com',
    category: 'Video Generation',
    rating: 4.5,
    featured: true
    ,
    pricing: 'Freemium'
  },
  {
    id: '79',
    name: 'Sora',
    description: 'OpenAI\'s text-to-video generation model',
    website: 'https://openai.com/sora',
    category: 'Video Generation',
    rating: 4.5
    ,
    pricing: 'Paid'
  },

  // AI DESIGN
  {
    id: '80',
    name: 'AutoDraw',
    description: 'Google\'s AI drawing tool that guesses what you\'re sketching',
    website: 'https://autodraw.com',
    category: 'Design',
    rating: 4.4
    ,
    pricing: 'Free'
  },
  {
    id: '81',
    name: 'Canva',
    description: 'Design platform with AI-powered templates and magic tools',
    website: 'https://canva.com',
    category: 'Design',
    rating: 4.8,
    featured: true
    ,
    pricing: 'Freemium'
  },
  {
    id: '82',
    name: 'Design.Com',
    description: 'AI-assisted logo and brand design platform',
    website: 'https://design.com',
    category: 'Design',
    rating: 4.0
    ,
    pricing: 'Freemium'
  },
  {
    id: '83',
    name: 'Framer',
    description: 'AI-powered web design and prototyping tool',
    website: 'https://framer.com',
    category: 'Design',
    rating: 4.3
    ,
    pricing: 'Freemium'
  },
  {
    id: '84',
    name: 'Microsoft Designer',
    description: 'AI design tool integrated with Microsoft 365 suite',
    website: 'https://designer.microsoft.com',
    category: 'Design',
    rating: 4.1
    ,
    pricing: 'Free'
  },
  {
    id: '85',
    name: 'Uizard',
    description: 'AI-powered UI/UX design tool for rapid prototyping',
    website: 'https://uizard.io',
    category: 'Design',
    rating: 4.4
    ,
    pricing: 'Freemium'
  },

  // AI DATA VISUALIZATION
  {
    id: '86',
    name: 'Deepnote',
    description: 'AI-enhanced data science notebook with collaboration features',
    website: 'https://deepnote.com',
    category: 'Data Visualization',
    rating: 4.2
    ,
    pricing: 'Freemium'
  },
  {
    id: '87',
    name: 'Flourish',
    description: 'AI-powered data visualization and storytelling platform',
    website: 'https://flourish.studio',
    category: 'Data Visualization',
    rating: 4.1
    ,
    pricing: 'Freemium'
  },
  {
    id: '88',
    name: 'Julius',
    description: 'AI data analyst that generates insights from your data',
    website: 'https://julius.ai',
    category: 'Data Visualization',
    rating: 4.0
    ,
    pricing: 'Freemium'
  },
  {
    id: '89',
    name: 'Visme',
    description: 'AI-powered data visualization and dashboard creation',
    website: 'https://visme.co',
    category: 'Data Visualization',
    rating: 3.9,
    logo: 'https://logo.clearbit.com/visme.co'
    ,
    pricing: 'Freemium'
  },
  {
    id: '90',
    name: 'Zing Data',
    description: 'Mobile-first business intelligence with AI insights',
    website: 'https://getzingdata.com',
    category: 'Data Visualization',
    rating: 3.8,
    logo: 'https://logo.clearbit.com/getzingdata.com'
    ,
    pricing: 'Freemium'
  },

  // AI CODING ASSISTANCE (New Additions)
  {
    id: '91',
    name: 'Bolt.new',
    description: 'Browser-based AI web developer to build and deploy full-stack apps instantly',
    website: 'https://bolt.new',
    category: 'Coding',
    rating: 4.5,
    logo: 'https://icon.horse/icon/bolt.new',
    featured: true
    ,
    pricing: 'Freemium'
  },
  {
    id: '92',
    name: 'Windsurf',
    description: 'AI-native IDE that understands your entire codebase context',
    website: 'https://codeium.com/windsurf',
    category: 'Coding',
    rating: 4.7,
    logo: 'https://icon.horse/icon/codeium.com'
    ,
    pricing: 'Freemium'
  },
  {
    id: '93',
    name: 'Lovable',
    description: 'Text-to-software tool for building apps without coding',
    website: 'https://lovable.dev',
    category: 'Coding',
    rating: 4.6,
    logo: 'https://icon.horse/icon/lovable.dev'
    ,
    pricing: 'Freemium'
  },
  {
    id: '94',
    name: 'v0.dev',
    description: 'Generative UI system by Vercel for instant frontend creation',
    website: 'https://v0.dev',
    category: 'Coding',
    rating: 4.6,
    logo: 'https://icon.horse/icon/v0.dev'
    ,
    pricing: 'Freemium'
  },

  // AI VIDEO GENERATION (New Additions)
  {
    id: '95',
    name: 'Google Veo',
    description: 'Google\'s most capable video generation model for high-definition 1080p video',
    website: 'https://deepmind.google/technologies/veo/',
    category: 'Video Generation',
    rating: 4.3,
    logo: 'https://icon.horse/icon/deepmind.google'
    ,
    pricing: 'Free'
  },
  {
    id: '96',
    name: 'Hailuo AI',
    description: 'High-coherence video generation model by MiniMax',
    website: 'https://hailuoai.com',
    category: 'Video Generation',
    rating: 4.2,
    logo: 'https://icon.horse/icon/hailuoai.com'
    ,
    pricing: 'Free'
  },
  {
    id: '97',
    name: 'Luma Dream Machine',
    description: 'High-quality AI video generation with realistic physics',
    website: 'https://lumalabs.ai/dream-machine',
    category: 'Video Generation',
    rating: 4.5,
    logo: 'https://icon.horse/icon/lumalabs.ai'
    ,
    pricing: 'Freemium'
  },

  // AI VOICE & MUSIC (New Category)
  {
    id: '98',
    name: 'ElevenLabs',
    description: 'The most realistic AI voice generator and text-to-speech software',
    website: 'https://elevenlabs.io',
    category: 'Voice & Music',
    rating: 4.8,
    logo: 'https://icon.horse/icon/elevenlabs.io',
    featured: true
    ,
    pricing: 'Freemium'
  },
  {
    id: '99',
    name: 'Suno',
    description: 'Create full songs with vocals and lyrics using simple text prompts',
    website: 'https://suno.com',
    category: 'Voice & Music',
    rating: 4.7,
    logo: 'https://icon.horse/icon/suno.com'
    ,
    pricing: 'Freemium'
  },
  {
    id: '100',
    name: 'Udio',
    description: 'AI music generation platform for high-fidelity musical tracks',
    website: 'https://udio.com',
    category: 'Voice & Music',
    rating: 4.6,
    logo: 'https://icon.horse/icon/udio.com'
    ,
    pricing: 'Freemium'
  },

  // AI RESEARCH (New Category)
  {
    id: '101',
    name: 'NotebookLM',
    description: 'Google\'s personalized AI research assistant that turns docs into podcasts',
    website: 'https://notebooklm.google.com',
    category: 'Research',
    rating: 4.8,
    logo: 'https://icon.horse/icon/notebooklm.google.com',
    featured: true
    ,
    pricing: 'Free'
  },
  {
    id: '102',
    name: 'Consensus',
    description: 'AI search engine for finding answers in scientific research papers',
    website: 'https://consensus.app',
    category: 'Research',
    rating: 4.7,
    logo: 'https://icon.horse/icon/consensus.app'
    ,
    pricing: 'Freemium'
  },
  {
    id: '107',
    name: 'Elicit',
    description: 'AI research assistant that automates research workflows',
    website: 'https://elicit.com',
    category: 'Research',
    rating: 4.6,
    logo: 'https://icon.horse/icon/elicit.com',
    pricing: 'Freemium'
  },

  // AI AGENTS (New Category)
  {
    id: '103',
    name: 'Gumloop',
    description: 'Drag-and-drop platform to build powerful AI agents and workflows',
    website: 'https://gumloop.com',
    category: 'Workflow Automation',
    rating: 4.6,
    logo: 'https://icon.horse/icon/gumloop.com',
    pricing: 'Freemium'
  }
]

export const getToolsByCategory = (category: string): Tool[] => {
  return toolsData.filter(tool =>
    tool.category.toLowerCase() === category.toLowerCase()
  )
}

export const getCategoryInfo = (category: string) => {
  const tools = getToolsByCategory(category)
  return {
    name: category,
    toolCount: tools.length,
    tools
  }
}