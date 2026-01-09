# MULASTAR AGENCIES Design Guidelines

## Design Approach
**Professional Content Platform** - Modern blog design emphasizing trust, opportunity, and growth. Reference inspiration: Stripe's editorial content, Medium's readability, Notion's clean aesthetics. Design communicates professionalism and legitimacy for digital earning opportunities in affiliate marketing, gaming, and digital art.

## Core Design Elements

### Typography
- **Font Family**: Inter (primary) via Google Fonts - professional, highly readable
- **Headings**: 
  - H1: 3rem desktop / 2.25rem mobile, font-bold
  - H2: 2.25rem desktop / 1.875rem mobile, font-semibold
  - H3: 1.75rem, font-semibold
- **Body**: 1.125rem (18px) for article content, 1rem base, font-normal
- **Line Height**: 1.7 body text, 1.2 headings

### Color Palette
- **Primary**: Deep Professional Blue (#1E40AF) - headers, primary CTAs, trust elements
- **Secondary**: Vibrant Growth Green (#059669) - success indicators, earning highlights, WhatsApp
- **Accent**: Premium Gold (#F59E0B) - badges, premium features, achievement markers
- **Neutrals**: White (#FFFFFF), Light Gray (#F3F4F6), Medium Gray (#6B7280), Charcoal (#1F2937)
- **Text**: Near-black (#111827) headings, Dark Gray (#374151) body

### Layout System
- **Spacing Units**: Tailwind 4, 8, 12, 16, 20, 24 for consistent vertical rhythm
- **Container**: max-w-7xl centered, px-4 mobile / px-8 desktop
- **Content Width**: max-w-4xl for article reading, max-w-6xl for grids

## Component Library

### Hero Section (Homepage)
- **Height**: 70vh (not 100vh - allows content preview)
- **Image**: Professional, aspirational imagery depicting success/opportunity/digital work
  - Subtle gradient overlay (deep blue to transparent) for text readability
  - Background position: center, cover
- **Content**: Centered overlay
  - Large headline: "Your Gateway to Digital Earning Opportunities" (text-5xl, font-bold, white)
  - Subheading: Brief value proposition (text-xl, white/80% opacity)
  - Primary CTA button: "Explore Opportunities" (blurred background: backdrop-blur-md, bg-white/20, white text, rounded-full, px-8 py-4)
  - NO hover states on blurred buttons
- **Trust Badge**: Small text below CTA: "Join 50,000+ earning members" (white/70% opacity)

### Navigation Header
- **Layout**: Logo left, nav center, "Join Now" CTA right
- **Styling**: White background, border-b with light shadow, sticky on scroll
- **Logo**: "MulaStar Agencies" text-2xl font-bold, gradient text (blue to green)
- **Menu Items**: Categories, Success Stories, Resources, About
- **Mobile**: Hamburger menu with slide-in drawer
- **Height**: 72px

### Article Card Grid
- **Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-8
- **Card Structure**:
  - Featured image top (aspect-video, rounded-t-xl)
  - Category badge (small pill, gold bg, dark text, absolute top-4 left-4)
  - Content padding: p-6
  - Title: text-xl font-semibold, 2 lines
  - Excerpt: text-gray-600, 3 lines max
  - Meta: Author avatar (small circle), date, read time
  - "Read More" link with arrow icon (green text)
- **Styling**: White bg, rounded-xl, shadow-md, hover:shadow-xl transition

### Article Detail Page
- **Hero Image**: Full-width featured image, aspect-video or aspect-[21/9], rounded-2xl within max-w-6xl container
- **Article Header**: 
  - Category badge + date (text-sm)
  - Title: text-4xl md:text-5xl font-bold, mb-4
  - Author info: Avatar, name, reading time
  - Social share buttons: LinkedIn, Twitter, WhatsApp (icon-only, subtle)
- **Content**: max-w-4xl centered, space-y-6, rich formatting
- **Section Breaks**: Use promotional images centered, max-w-3xl, rounded-lg, shadow-lg, my-12
- **Sidebar** (desktop): Sticky "Quick Actions" card - Join Now CTA, WhatsApp contact, Related categories

### Fixed Action Elements
- **WhatsApp Floating Button**:
  - Position: fixed bottom-8 right-8
  - Size: 64px circle, green bg (#059669), white icon
  - Shadow: shadow-2xl, subtle pulse animation
  - Z-index: 50
- **Top CTA Bar** (optional scroll trigger):
  - Appears after scrolling past hero
  - Slim banner at top: "Ready to start earning? Join MulaStar Today" + CTA button
  - Blue background, white text, center-aligned

### Footer
- **Layout**: 4-column grid (mobile: stacks)
  - Col 1: Logo, tagline, social icons
  - Col 2: Quick Links (About, Categories, Success Stories)
  - Col 3: Resources (Getting Started, FAQs, Contact)
  - Col 4: Contact (WhatsApp, Email, Office hours)
- **Styling**: bg-gray-900, white text, py-16
- **Bottom Bar**: Copyright, Privacy, Terms (border-t border-gray-800, py-6)

## Images Strategy

### Homepage
- **Hero Image**: Large, professional imagery - digital workspace, success visualization, diverse people working on laptops, abstract growth/opportunity graphics
- **Article Cards**: Each card has featured image - screenshots of opportunities, success stories, platform previews, earnings dashboards

### Article Pages
- **Featured Hero**: Full-width article-specific imagery at top
- **In-Content Images**: 
  - Screenshots of affiliate platforms, gaming interfaces, digital art marketplaces
  - Infographics showing earning potential, step-by-step guides
  - Testimonial images with real user success stories
  - Centered, max-w-3xl, rounded-lg, shadow-lg, my-12

### Image Descriptions
- Professional, high-quality imagery showing digital work, earnings, opportunities
- Use genuine-looking screenshots and realistic success representations
- Avoid overly promotional or stock photo aesthetics
- Images should feel authentic and trustworthy

## Additional Sections

### Success Stories Section (Homepage)
- Grid of 3 testimonial cards
- Each: User photo, quote, name, earnings achievement badge (gold), category (gaming/art/affiliate)
- Gradient background: subtle blue-to-green

### Opportunities Categories (Homepage)
- 3 large feature cards: Affiliate Marketing, Gaming, Digital Art
- Each card: Icon, title, brief description, "Learn More" link
- Horizontal layout desktop, stacked mobile
- White cards on light gray section background

### Trust Indicators
- "As Featured In" section: Logo strip of platforms/publications (grayscale, subtle)
- Stats bar: "50K+ Members", "₦500M+ Earned", "98% Success Rate" (large numbers, gold accents)

## Mobile-First Priorities
- Hero: 50vh on mobile for faster content access
- Cards: Full-width with generous padding
- Touch targets: 48px minimum
- Readable: 18px base font size
- WhatsApp button: Positioned for right-thumb access
- Optimized images: WebP format, lazy loading

## Key Design Principles
- **Trust Through Design**: Professional polish, consistent spacing, quality imagery
- **Clarity**: Clear CTAs, obvious navigation, readable content
- **Growth Visualization**: Use upward visual motifs, positive color associations
- **Responsive Excellence**: Flawless mobile experience, no compromises
- **Performance**: Fast loading, optimized assets, minimal animations
- **Accessibility**: WCAG 2.1 AA compliant, proper contrast ratios, semantic HTML