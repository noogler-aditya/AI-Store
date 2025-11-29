# 🌌 AI Store

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Motion-black?style=for-the-badge&logo=framer)

**AI Store** is a modern, visually immersive directory for discovering the best AI tools. Built with performance and aesthetics in mind, it features a curated collection of AI resources organized by category, pricing, and popularity.

---

## ✨ Key Features

### 🔍 Discovery & Navigation
- **Smart Search**: Integrated search bar in the navbar for instant tool lookup.
- **Categorized Directory**: Tools organized into intuitive categories (Chatbots, Coding, Design, Video, etc.).
- **Dynamic Filtering**: Filter tools by pricing model: **Free**, **Freemium**, or **Paid**.

### 🎨 Immersive UI/UX
- **Cosmic Theme**: Features a stunning "Black Hole" video background and glassmorphism effects.
- **Smooth Animations**: Powered by **Framer Motion** for fluid page transitions and card interactions.
- **Responsive Design**: Fully optimized grid layouts for mobile, tablet, and desktop.

### 🛠️ Tool Insights
- **Detailed Cards**: Each tool card displays the logo, rating, description, and pricing badge.
- **Live Counts**: Categories show the exact number of available tools dynamically.
- **Direct Access**: One-click access to tool websites.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) & [Heroicons](https://heroicons.com/)
- **Analytics**: Vercel Analytics & Speed Insights

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-store.git
   cd ai-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open the app**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```bash
├── app/                  # Next.js App Router pages
│   ├── category/         # Dynamic category pages
│   ├── layout.tsx        # Root layout with Navbar/Footer
│   └── page.tsx          # Landing page
├── components/           # React components
│   ├── main/             # Core layout (Hero, Navbar, Footer)
│   ├── sub/              # Sub-components (HeroContent)
│   ├── CategoriesSection # Category grid display
│   ├── ToolGrid.tsx      # Filterable grid of tool cards
│   └── SearchBar.tsx     # Search functionality
├── data/                 # Static data
│   └── tools.ts          # Database of AI tools
├── public/               # Static assets (Videos, Icons)
└── ...
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.
