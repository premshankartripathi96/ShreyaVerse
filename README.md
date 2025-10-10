# Shreya's Birthday Celebration Website

A beautiful, romantic birthday celebration website built with React, TypeScript, and Tailwind CSS. This is a client-side only application featuring animations, countdown timers, memory galleries, and heartfelt messages.

## Features

- 🎂 Beautiful birthday celebration theme
- 💕 Romantic pink color scheme
- ✨ Smooth animations and transitions
- 🎁 Interactive gift box overlay
- 🎈 Floating hearts animation
- ⏰ Countdown timer
- 📸 Memory gallery
- 💌 Heartfelt messages
- 📱 Fully responsive design

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Routing**: Wouter
- **State Management**: TanStack Query
- **Animations**: Framer Motion + CSS animations
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ShreyaVerse
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Deployment

This project is ready to deploy on both Vercel and Netlify.

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect the Vite framework and use the `vercel.json` configuration
4. Your site will be deployed automatically

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Netlify will use the `netlify.toml` configuration automatically
4. Your site will be deployed automatically

### Manual Deployment

You can also deploy manually by:

1. Run `npm run build`
2. Upload the contents of the `dist` folder to any static hosting service

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   ├── lib/           # Utility functions
│   │   └── index.css      # Global styles
│   └── index.html         # HTML template
├── components.json        # shadcn/ui configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── vite.config.ts         # Vite configuration
├── vercel.json            # Vercel deployment config
├── netlify.toml           # Netlify deployment config
└── package.json           # Dependencies and scripts
```

## Customization

The website is designed for Shreya's birthday celebration. To customize it for someone else:

1. Update the name in the components
2. Modify the birthday date in the countdown timer
3. Replace images in the memory gallery
4. Update the heartfelt messages
5. Adjust the color scheme in `tailwind.config.ts`

## License

MIT License - feel free to use this project for your own birthday celebrations!
