# Overview

This is a romantic birthday celebration website dedicated to someone named Shreya. It's a full-stack application built with React on the frontend and Express.js on the backend, featuring a beautiful, animated user interface with romantic themes, countdown timers, memory galleries, and heartfelt messages. The application is designed as a personalized birthday tribute with pink/romantic color schemes and celebratory animations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom romantic color variables and CSS custom properties
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation integration
- **Typography**: Custom font stack including Dancing Script, Playfair Display, and Lato

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Build**: esbuild for production bundling
- **Storage Interface**: Abstract storage layer with in-memory implementation for user management
- **API Structure**: RESTful API with /api prefix routing

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle with migrations support and Zod schema integration
- **Connection**: Neon Database serverless connection (@neondatabase/serverless)
- **Schema**: User management with username/password authentication
- **Session Storage**: PostgreSQL session store (connect-pg-simple)

## Authentication and Authorization
- **User Schema**: Simple user model with id, username, and password fields
- **Storage Layer**: Abstracted through IStorage interface supporting CRUD operations
- **Session Management**: Express sessions with PostgreSQL backing store

## External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **UI Framework**: Radix UI primitives for accessible components
- **Animation**: CSS animations and transforms for floating hearts and celebratory effects
- **Image Assets**: Unsplash and Pexels for stock photography in memory gallery
- **Development Tools**: Replit-specific plugins for development environment integration
- **Font Services**: Google Fonts for Dancing Script, Playfair Display, and Lato typefaces

## Design Patterns
- **Component Architecture**: Modular React components with clear separation of concerns
- **Shared Types**: TypeScript types shared between client and server via shared/ directory
- **Environment Configuration**: Environment-based configuration for database connections
- **Development Tooling**: Hot module replacement and error overlay for development experience
- **Responsive Design**: Mobile-first responsive design with Tailwind breakpoints
- **Accessibility**: ARIA attributes and semantic HTML through Radix UI components