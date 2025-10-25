# Design Guidelines: North Shore Pickleball Club - Coming Soon Website

## Design Approach
**Reference-Based**: Draw inspiration from modern sports club websites and community-focused landing pages with a vibrant, welcoming aesthetic that balances professionalism with approachability.

## Core Design Principles
- Clean, mobile-first layout optimized for all three audience segments
- Vibrant pickleball-themed color palette: soft blues, energetic yellows, fresh greens
- Friendly, professional tone with rounded, sans-serif typography
- Information hierarchy that balances enthusiasm with clarity
- Single-page scrolling experience with distinct, well-organized sections

## Typography System
**Font Selection**: Use Google Fonts
- **Primary Headings**: Rounded sans-serif (e.g., Nunito, Poppins) - Bold (700), sizes 2.5rem-3.5rem for hero, 2rem-2.5rem for section headers
- **Body Text**: Clean sans-serif (e.g., Inter, Open Sans) - Regular (400), size 1rem-1.125rem
- **Accent/CTAs**: Semi-bold (600) for emphasis

## Layout System
**Spacing**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, py-8, mb-12, etc.)
**Container**: max-w-6xl centered with px-4 for mobile breathing room
**Section Padding**: py-12 mobile, py-16 tablet, py-20 desktop

## Page Structure & Sections

### 1. Coming Soon Banner (Top)
- Sticky or fixed position notification bar
- Center-aligned text: "Website Coming Soon — Stay Tuned!"
- Subtle background color differentiation with soft shadow or border
- Height: py-3 to py-4, remains visible during scroll

### 2. Hero Section - Logo & Identity
- **No large hero image** - focus on logo prominence
- WPA logo centered and large (w-48 to w-64)
- Club name as H1 directly below logo (text-3xl to text-4xl)
- Subtitle in muted text: "Proudly Affiliated with the World Pickleball Association (WPA)"
- Generous vertical spacing (py-16 to py-24)
- Clean white or soft gradient background

### 3. Club Details Section
**Layout**: Multi-column grid on desktop (2 columns), single column mobile
**Icon Integration**: Use Heroicons for visual markers
- 📍 Location block with map-pin icon
- 📅 Schedule block with calendar icon  
- 🎾 Court Features block with badge icon
- 💲 Pricing block with currency icon
- 📧 Contact block with mail/phone icons

**Content Structure**: Each block contains:
- Icon + heading (text-lg, font-semibold)
- Formatted details with proper line spacing (leading-relaxed)
- Preserve exact schedule times and all details from requirements

**Visual Treatment**: 
- Cards with subtle borders or backgrounds (bg-gray-50)
- Rounded corners (rounded-lg)
- Padding p-6 to p-8
- Hover subtle elevation (shadow-md)

### 4. Coaching & Certifications Section
- Single column layout, max-w-4xl
- Bullet points with check icons
- Highlight John Gill's credentials prominently
- YouTube link styled as accent-colored text link
- Background subtle color shift from previous section

### 5. Featured Article Section
**Image Display**: 
- Large, clickable image for "North Shore Living ARTICLE - Pickleball Fever Hits Primrose Park.png"
- Centered, max-w-3xl
- Rounded corners (rounded-xl)
- Subtle shadow (shadow-lg)
- Hover state: slight scale transform

**CTA Button**: 
- Below image, center-aligned
- "Read the Article – Pickleball Fever Hits Primrose Park"
- Primary button styling with external link icon
- Opens in new tab

### 6. Stay Connected Section
**Layout**: Center-aligned content block
- Heading: "Stay Connected" (text-2xl to text-3xl)
- Bulleted list of coming features (Online registration, Tournaments, Member news)
- Mailing list mockup: Simple email input with subscribe button
- Form centered, max-w-md
- Input + button horizontal layout on desktop, stacked mobile

## Component Library

### Buttons
**Primary CTA**: 
- Rounded (rounded-full or rounded-lg)
- Generous padding (px-8 py-3)
- Bold text
- Bright accent color from palette
- No hover/active interactions needed (component handles)

**Secondary/Outline**:
- Border variant for less prominent actions
- Same sizing as primary

### Cards
- Subtle background (bg-white or bg-gray-50)
- Border or shadow for definition
- Rounded corners (rounded-lg to rounded-xl)
- Padding p-6 to p-8
- Hover: subtle shadow increase

### Icons
- Use Heroicons via CDN
- Size: w-6 h-6 for inline, w-8 h-8 for feature blocks
- Color matches section accent or primary brand color

### Links
- Underline on hover
- Color from accent palette
- External links include small icon indicator

## Responsive Behavior
**Mobile (< 768px)**:
- Single column throughout
- Stack all grid layouts vertically
- Reduce heading sizes by 25-30%
- Increase touch target sizes (min 44px)
- Banner remains fixed/sticky

**Tablet (768px - 1024px)**:
- 2-column grids where appropriate
- Moderate spacing adjustments

**Desktop (> 1024px)**:
- Full multi-column layouts in Club Details
- Maximum container widths enforced
- Generous whitespace

## Images
**WPA Logo**: Centered placement in hero, high-quality PNG
**Article Image**: Large feature image in Section 5, clickable, optimized for web
**No background hero image** - clean, focused layout

## Accessibility
- Semantic HTML structure (header, main, sections, footer)
- Sufficient color contrast ratios (WCAG AA minimum)
- Focus states visible on all interactive elements
- Alt text for all images
- Clear heading hierarchy (H1 → H2 → H3)

## Content Tone Per Audience
**Young Adults**: Emphasize "social play," "no partner required," "supplied gear"
**Families**: Highlight "flexible schedules," "all skill levels," "coaching available"
**Seniors**: Focus on "no wait times," "organized sessions," "easy booking"

Maintain this multi-generational appeal throughout copy and visual presentation.