# Overview

This is a full-stack web application built with React and Express, featuring a modern marketing/business website for "Aurum Empire" - a digital marketing agency. The application uses a monorepo structure with separate client and server directories, sharing common schemas and types. The frontend is built with React, TypeScript, and Tailwind CSS using shadcn/ui components, while the backend is an Express.js server with TypeScript. The application includes database integration using Drizzle ORM with PostgreSQL support.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation schemas
- **UI Components**: Comprehensive set of Radix UI primitives wrapped in shadcn/ui components

## Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database Layer**: Drizzle ORM with PostgreSQL as the primary database
- **Development Setup**: Hot reloading with Vite integration for seamless development experience
- **Session Management**: PostgreSQL session storage using connect-pg-simple
- **API Structure**: RESTful endpoints with `/api` prefix for all backend routes

## Database Schema
- **Users Table**: Basic user management with id, username, and password fields
- **Schema Validation**: Zod schemas for runtime type checking and validation
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Type Safety**: Full TypeScript integration with inferred types from database schema

## Build and Deployment
- **Development**: Concurrent client and server development with Vite HMR
- **Production Build**: Separate build processes for client (Vite) and server (ESBuild)
- **Module System**: ESM modules throughout the application for modern JavaScript support
- **Asset Management**: Vite handles all frontend asset bundling and optimization

## Design System
- **Color Scheme**: Custom CSS variables for consistent theming with neutral base colors
- **Typography**: Inter font family for clean, modern typography
- **Component Variants**: Class Variance Authority for systematic component styling
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL database (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database queries and schema management
- **Session Store**: PostgreSQL-backed session storage (connect-pg-simple)

## UI and Styling
- **Radix UI**: Comprehensive collection of unstyled, accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Class Variance Authority**: Utility for creating component variants

## Development Tools
- **Vite**: Fast build tool and development server with HMR support
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for server-side code
- **PostCSS**: CSS processing with Tailwind CSS integration

## Runtime and Utilities
- **React Query**: Server state management and caching
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Schema validation for runtime type safety
- **Date-fns**: Modern date utility library
- **Wouter**: Lightweight routing library for React