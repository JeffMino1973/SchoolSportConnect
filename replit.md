# NSW School Sport Programs - Educational Resource Platform

## Overview

This is a web application for NSW School Sport Programs, providing educational resources for teachers. The platform delivers 45 units of sport-based learning activities across three main categories: Sport Specific Units (Stage 2-3), Game Category Units (Early Stage 1 & Stage 1), and Inclusive & Adaptive Sport programs. Teachers can browse sports, access structured lesson plans with embedded video demonstrations, download comprehensive PDF lesson plans, download activity cards, and explore professional learning resources.

## Recent Updates (November 2025)

**Enhanced Multimedia Features**:
- **PDF Generation**: Teachers can download professional PDF lesson plans for any sport with complete 5-week units. PDFs include NSW DoE branding, sport details, and all weekly lesson content (Fast Start, Skill Development, Modified Games, Reflection).
- **Video Demonstrations**: Embedded YouTube videos in lesson plan weeks provide visual demonstrations of techniques and skills. 22+ videos integrated across 9 sports.
- **Sport Images**: High-quality stock images added to sport cards and detail pages for visual appeal and better user experience. 10 sports now have dedicated imagery.

**Comprehensive Lesson Plans**: Full 5-week structured lesson plans added for 9 key sports:
1. Netball (4 videos)
2. Football/Soccer (3 videos)
3. Cricket (2 videos)
4. Basketball (3 videos)
5. Touch Football (2 videos)
6. Australian Football (1 video)
7. Gymnastics (2 videos)
8. Volleyball (3 videos)
9. Athletics (2 videos)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight alternative to React Router. Routes include home, sport units listing/detail, game categories listing/detail, overview, and resources pages.

**State Management**: TanStack Query (React Query) for server state management with customized query client configuration. No global client state management library - component state handled with React hooks.

**UI Component Library**: Shadcn UI (Radix UI primitives) with Tailwind CSS for styling. Design system follows Material Design principles adapted for educational content, using the "new-york" style variant with neutral base colors.

**Styling Approach**: Utility-first CSS with Tailwind, custom design tokens defined in CSS variables for theming. Typography uses Inter/Roboto font stack. Spacing follows consistent 4-unit rhythm (4, 6, 8, 12, 16px). Component library includes cards, breadcrumbs, headers, footers, search bars, and loading states.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript support.

**API Design**: RESTful API endpoints serving JSON data:
- `/api/sports` - List all sport units
- `/api/sports/:slug` - Get specific sport unit by slug
- `/api/game-categories` - List all game categories
- `/api/game-categories/:slug` - Get specific game category
- `/api/resources` - List professional learning resources
- `/api/overview` - Get overview content sections

**Data Layer**: Currently using in-memory storage (MemStorage class) with seeded data. Structured to support migration to database storage through IStorage interface abstraction.

**Development vs Production**: Separate entry points (`index-dev.ts` and `index-prod.ts`). Development mode integrates Vite middleware for HMR and serves the client application. Production mode serves pre-built static assets from the dist folder.

### Data Storage Solutions

**Current Implementation**: In-memory storage with TypeScript classes implementing the IStorage interface. Data includes sport units, game categories, professional learning resources, and overview content.

**Database Schema**: Drizzle ORM configured for PostgreSQL (via Neon serverless). Schema defined in `shared/schema.ts` with Zod validation schemas:
- `sportUnitSchema`: Sport units with weeks of lesson plans (includes optional videoUrl field for embedded demonstrations)
- `gameCategorySchema`: Game categories with activities (includes optional videoUrl field)
- `professionalLearningResourceSchema`: Learning resources
- `overviewContentSchema`: Overview page content sections
- `favorites`: User favorites table for bookmarking sport units and game categories
- `notes`: User notes table for personal annotations on lesson plan weeks

**Migration Path**: Database configuration exists (drizzle.config.ts) but actual database tables not yet created. The storage abstraction allows switching from MemStorage to database implementation without changing API routes.

### Design System

**Component Patterns**: Card-based layouts for content display (sport cards, category cards, resource cards). Consistent use of badges for metadata, buttons for actions, and breadcrumbs for navigation hierarchy.

**Responsive Design**: Mobile-first approach with breakpoints at md (768px) and lg (1024px). Grid layouts adapt from single column on mobile to 2-3 columns on larger screens.

**Accessibility**: Semantic HTML structure, ARIA labels on navigation elements, keyboard-navigable components via Radix UI primitives, proper heading hierarchy.

**Visual Hierarchy**: Clear information architecture with hero sections, section spacing (py-12 mobile, py-16 desktop), and consistent typography scale (text-3xl to text-sm).

## External Dependencies

### Third-Party Services

**Font Delivery**: Google Fonts for Inter and Roboto typefaces, loaded via link tags with preconnect optimization.

**External Resources**: NSW Department of Education resources linked for activity cards and policy documents. External professional learning course links to provider platforms.

### Key npm Packages

**UI Components**: 
- Radix UI primitives (@radix-ui/*) for accessible, unstyled components
- Tailwind CSS for utility-first styling
- class-variance-authority and clsx for conditional class composition

**Data Fetching**:
- @tanstack/react-query for server state management
- Native fetch API for HTTP requests

**Forms & Validation**:
- react-hook-form for form state management
- zod for schema validation
- @hookform/resolvers for integration

**Database & ORM**:
- drizzle-orm for type-safe database queries
- @neondatabase/serverless for PostgreSQL connection
- drizzle-zod for schema-to-validation conversion

**Development Tools**:
- Vite for fast development and optimized builds
- esbuild for server-side bundling in production
- tsx for TypeScript execution in development

**Utilities**:
- wouter for lightweight routing
- date-fns for date manipulation
- nanoid for unique ID generation
- embla-carousel-react for carousel components
- jsPDF for PDF generation

**Media Components**:
- VideoPlayer component for embedded YouTube demonstrations (16:9 responsive aspect ratio)
- sportImages mapping file for centralized image asset management with graceful fallbacks

### Build & Deployment

**Build Process**: Client built with Vite (outputs to dist/public), server bundled with esbuild (outputs to dist/index.js). Single production command runs the bundled Express server serving static assets.

**Environment Variables**: DATABASE_URL required for database connection (enforced in drizzle.config.ts).

**Asset Handling**: Static assets served from attached_assets directory (aliased as @assets in Vite config). Favicon and other public assets in client directory root.