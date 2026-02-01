# Project Dashboard 📊

A modern, responsive project management dashboard built with Next.js 15, TypeScript, and Tailwind CSS. Track all your business projects with a beautiful Kanban board interface.

## Features

- **📋 Kanban Board** - Drag and drop tasks between Backlog, In Progress, Review, and Done columns
- **📁 Project Overview** - See all projects with progress bars and quick stats
- **✅ Task Management** - Add, edit, delete tasks with priorities and due dates
- **🏠 Dashboard Home** - Overview with stats, upcoming deadlines, and recent activity
- **🌙 Dark Mode** - Toggle between light and dark themes
- **📱 Responsive** - Works on desktop and mobile

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **@hello-pangea/dnd** for drag and drop
- **date-fns** for date formatting
- **lucide-react** for icons
- **localStorage** for data persistence (no database needed)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to see the dashboard.

## Pre-populated Projects

This dashboard comes pre-configured with James's business projects:

- 🏢 **Positive Media Promotions** - Main promotional products business
- 🛒 **Cotton Shoppers** - E-commerce for cotton bags
- 🧶 **Mimi and Thomas** - Janet's cashmere business
- 🎨 **Visual Proof Tool** - Logo mockup SaaS
- 🔌 **Supplier API Hub** - Unified supplier API
- 🖨️ **Kids 3D** - Kids' 3D printing business
- 💰 **KidzMoney** - Financial education for kids
- 🎮 **Ultimate Dad Mode** - Gaming YouTube channel

## Data Storage

Data is stored in the browser's localStorage. To reset to initial data, clear your browser's localStorage for the domain.

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/PMPcodeplace/project-dashboard)

## License

MIT
