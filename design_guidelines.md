# NSW School Sport Programs - Design Guidelines

## Design Approach

**System-Based Design**: Material Design principles adapted for educational content delivery, prioritizing accessibility, clear information hierarchy, and efficient navigation. This is a utility-focused application where teachers need quick access to structured lesson content.

## Typography

**Font Stack**: 
- Primary: 'Inter' or 'Roboto' (Google Fonts) - clean, highly readable for UI elements
- Headings: Font weight 600-700, sizes from text-3xl (hero) down to text-lg (section headers)
- Body: Font weight 400, text-base (16px) for optimal readability
- Small text: text-sm for metadata, captions
- Use consistent line-height of leading-relaxed (1.625) for body content

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-6 or p-8
- Section spacing: py-12 (mobile), py-16 (desktop)
- Grid gaps: gap-6 or gap-8
- Container max-width: max-w-7xl with px-4 or px-6

**Grid Patterns**:
- Sport cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Category cards (homepage): grid-cols-1 md:grid-cols-3
- Game category tiles: grid-cols-2 md:grid-cols-3 lg:grid-cols-5

## Component Library

### Navigation
- **Header**: Fixed top navigation with logo (NSW DoE), main nav links (Home, Units, Overview, Resources), breadcrumbs below on content pages
- **Breadcrumbs**: text-sm with chevron separators, show full path
- **Footer**: Multi-column layout with quick links, accessibility links, department contacts, NSW Government branding

### Cards (Primary Component)
- **Sport Cards**: Vertical card with image top (aspect-ratio 4:3), sport name (text-xl font-semibold), stage indicator, "View Units" button, "Download Activity Cards" link
- **Category Cards**: Larger hero cards with background image, centered text overlay with blur backdrop, descriptive subtitle
- **Resource Cards**: Horizontal layout with icon/image left, title and description right, external link indicator

### Content Sections
- **Hero (Homepage)**: Full-width with background pattern or subtle texture, centered heading (text-4xl md:text-5xl font-bold), subtitle, 3-card category grid below
- **Overview Section**: Prose-width content (max-w-3xl) with text-lg for introduction, bulleted lists with custom markers, inline emphasis
- **Session Structure**: Timeline/stepper component showing Fast Start → Skill Development → Modified Games → Reflection with time allocations

### Buttons & Links
- **Primary Button**: Rounded (rounded-lg), medium size (px-6 py-3), font-medium, prominent for main actions
- **Secondary Button**: Outlined variant for alternative actions
- **Text Links**: Underline on hover, external link icon for PDF downloads and external resources
- **Blurred buttons on images**: backdrop-blur-sm with semi-transparent background when over hero images

### Data Display
- **Table (for weekly units)**: Responsive with horizontal scroll on mobile, alternating row treatment, sticky header
- **Tags**: Rounded-full badges for stage levels (e.g., "Stage 2-3", "Early Stage 1"), small text (text-xs or text-sm)
- **Icons**: Heroicons via CDN for UI elements (chevrons, download, external link, menu)

## Page Layouts

### Homepage
- Hero section (h-auto, not forced viewport) with site title and introduction
- 3-column category grid for Sport Specific, Game Category, Inclusive units
- Overview section introducing Sport Education model
- Professional Learning section with course cards (2-column on desktop)
- Footer with comprehensive links

### Sport Listing Pages
- Page header with title and description
- Filter/search bar (future enhancement placeholder)
- Grid of sport cards (3 columns desktop, 2 tablet, 1 mobile)
- Each card links to individual sport page with weekly units

### Individual Sport Pages
- Breadcrumb navigation
- Sport hero (h-48 to h-64) with sport name and image
- Tabs or sections for: Weekly Units (table layout), Activity Cards (download links), Equipment List
- Weekly units displayed as expandable accordion or table with week number, focus, activities

### Documentation Pages (Overview)
- Sidebar navigation (sticky on desktop) with page sections
- Main content in prose format (max-w-3xl)
- Visual diagrams for session structure
- Callout boxes for important information (border-l-4 with background fill)

## Images

**Image Strategy**:
- **Homepage hero**: Subtle background pattern or abstract sport-themed illustration (NOT photo-realistic, keeps professional tone)
- **Sport cards**: Action photos of each sport (netball, football, etc.) - use placeholder images or illustrations
- **Category cards**: Representative imagery for each category (children playing sports)
- **No large photo hero**: Keep homepage clean and focused on navigation to content

**Image Specifications**:
- Sport card images: 16:9 or 4:3 aspect ratio, object-cover
- Background images: Subtle opacity (20-30%) when used under text
- All images with proper alt text for accessibility

## Accessibility

- Maintain WCAG 2.1 AA standards throughout
- All interactive elements keyboard navigable
- Focus indicators visible on all focusable elements
- Semantic HTML structure (header, nav, main, section, article, footer)
- Skip to main content link
- ARIA labels for icon-only buttons
- Proper heading hierarchy (single h1 per page)

## Special Considerations

**Government/Educational Context**:
- Professional, trustworthy appearance
- No distracting animations or effects
- Clear, straightforward language in UI
- Prominent accessibility and privacy links in footer
- External link disclaimers where appropriate
- PDF download indicators clearly marked
- Responsive design prioritizing mobile teachers/staff

**Performance**:
- Lazy load images below fold
- Optimize card grids for quick scanning
- Minimal JavaScript requirements
- Progressive enhancement approach