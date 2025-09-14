# BlogSpace - Modern Next.js Blog Application

A beautiful, full-featured blog application built with Next.js 13+ (App Router), TypeScript, TanStack Query, and Tailwind CSS. Features server-side rendering, dynamic routing, real-time search, and modern SEO optimization.

## ✨ Features

- **Server-Side Rendering**: Homepage with optimized SSR for better performance and SEO
- **Dynamic Routing**: Individual blog post pages with full content (`/posts/[id]`)
- **Real-time Search**: Filter posts by title with instant results
- **Modern UI**: Clean, minimal design with responsive layout
- **SEO Optimized**: Meta tags, OpenGraph, Twitter Cards, and semantic HTML
- **Accessibility**: Proper ARIA labels, semantic elements, and keyboard navigation
- **Performance**: Optimized with TanStack Query for data fetching and caching

## 🛠 Tech Stack

- **Frontend**: Next.js 13+ (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Data Fetching**: TanStack Query (React Query)
- **API**: JSONPlaceholder (public REST API)
- **Icons**: Lucide React
- **Deployment**: Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/blogspace.git
cd blogspace
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## 📱 Features Overview

### Homepage
- Hero section with gradient background
- Grid layout of blog post cards
- Real-time search functionality
- Responsive design for all devices
- Loading states and error handling

### Individual Blog Posts
- Dynamic routing with Next.js App Router
- Full blog post content with proper typography
- Author information and bio
- Social sharing capabilities
- SEO-optimized meta tags
- Back navigation

### UI Components
- **Navbar**: Logo, search bar, navigation links
- **Blog Cards**: Title, excerpt, author, read more button
- **Footer**: Social links, quick navigation, company info
- **Loading States**: Elegant spinners and skeletons
- **Error States**: User-friendly error messages

## 🎨 Design System

### Colors
- **Primary**: Slate (#1e293b)
- **Secondary**: Blue (#3b82f6)
- **Accent**: Emerald (#10b981)
- **Background**: Light gray (#f8fafc)
- **Text**: Slate variants for hierarchy

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold weights with proper line-height
- **Body**: Regular weight with optimized reading experience
- **Scale**: Consistent type scale for hierarchy

### Layout
- **Responsive**: Mobile-first approach
- **Grid**: CSS Grid and Flexbox for layouts
- **Spacing**: 8px base unit system
- **Breakpoints**: Mobile (0-767px), Tablet (768-1023px), Desktop (1024px+)

## 📊 Performance Features

- **Data Caching**: TanStack Query with smart cache management
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based code splitting
- **Static Generation**: Pre-rendered pages for better performance
- **Lazy Loading**: Components loaded on demand

## 🔍 SEO Features

- **Meta Tags**: Dynamic meta tags for each post
- **OpenGraph**: Social media sharing optimization
- **Twitter Cards**: Enhanced Twitter sharing
- **Structured Data**: Schema markup for search engines
- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Sitemap**: Auto-generated sitemap for search engines

## 🌐 API Integration

Using JSONPlaceholder API for demo data:
- **Posts**: `https://jsonplaceholder.typicode.com/posts`
- **Users**: `https://jsonplaceholder.typicode.com/users`
- **Comments**: `https://jsonplaceholder.typicode.com/comments`

## 📁 Project Structure

```
blogspace/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Homepage component
│   ├── posts/
│   │   └── [id]/
│   │       ├── page.tsx   # Individual post page
│   │       └── not-found.tsx
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── blog-card.tsx     # Blog post card component
│   ├── footer.tsx        # Site footer
│   ├── navbar.tsx        # Navigation component
│   └── providers.tsx     # Query client provider
├── lib/                  # Utility functions
│   ├── api.ts           # API functions
│   └── utils.ts         # Helper utilities
└── public/              # Static assets
```

## 🚀 Deployment

The app is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

**Live Demo**: [https://blogspace.vercel.app](https://blogspace.vercel.app)

## 📸 Screenshots

### Homepage
- Clean hero section with search functionality
- Responsive blog post grid
- Modern card design with hover effects

### Individual Post Page
- Full post content with proper typography
- Author bio and information
- Social sharing capabilities
- Responsive layout

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [TanStack Query](https://tanstack.com/query) - Data fetching and caching
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Lucide](https://lucide.dev/) - Beautiful icons
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - Fake REST API

---

Built with ❤️ using Next.js and modern web technologies.