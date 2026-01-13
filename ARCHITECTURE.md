# 📋 Code Architecture & Components Guide

## Component Architecture

### Astro Pages Structure

Each Astro page imports React components with `client:load` directive for interactivity:

```astro
---
import Component from '../components/Component.jsx';
import '../styles/global.css';
---

<html>
  <head>
    <!-- Meta tags -->
  </head>
  <body>
    <Component client:load />
  </body>
</html>
```

---

## Component Details

### 1. Navbar Component
**Location:** `src/components/Navbar.jsx`

```jsx
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  // Features:
  // - Mobile hamburger menu toggle
  // - Links to all pages
  // - Sticky positioning
  // - Blue active state on Contact button
}
```

**Key Features:**
- React state for menu toggle
- Responsive mobile menu
- Navigation links to all pages
- Sticky positioning at top

---

### 2. Hero Component
**Location:** `src/components/Hero.jsx`

```jsx
export default function Hero() {
  // Returns:
  // - Gradient background (blue-600 to blue-800)
  // - Large headline
  // - Subtitle text
  // - Two CTA buttons (Browse & Get Started)
}
```

**Key Features:**
- Gradient background
- Responsive text sizing
- Two action buttons
- Mobile-friendly spacing

---

### 3. PropertyCard Component
**Location:** `src/components/PropertyCard.jsx`

```jsx
export default function PropertyCard({ property }) {
  // Props: { id, title, price, location, image, description, beds, baths, sqft }
  
  // Displays:
  // - Property image with price overlay
  // - Title and location
  // - Description preview
  // - 3-column stats (beds, baths, sqft)
  // - View Details button
}
```

**Key Features:**
- Accepts property object as prop
- Image overlay with price
- Hover effects (shadow, scale)
- Grid for property specs
- Call-to-action button

---

### 4. FeaturedProperties Component
**Location:** `src/components/FeaturedProperties.jsx`

```jsx
export default function FeaturedProperties({ properties }) {
  // Props: array of properties
  // Displays first 6 properties in 3-column grid
  
  // Features:
  // - Grid layout using map()
  // - "View All Properties" button
  // - Section title and description
}
```

**Key Features:**
- Takes properties array as prop
- Maps properties to PropertyCard components
- Responsive grid (1-2-3 columns)
- Link to all properties page

---

### 5. Testimonials Component
**Location:** `src/components/Testimonials.jsx`

```jsx
export default function Testimonials() {
  // Hard-coded testimonials array with:
  // - name, role, image, text, rating
  
  // Displays:
  // - 3 testimonial cards
  // - Client images (circular)
  // - Star ratings
  // - Quote text
}
```

**Key Features:**
- 3 sample testimonials
- Circular images
- Star ratings
- Professional layout
- Consistent styling

---

### 6. Footer Component
**Location:** `src/components/Footer.jsx`

```jsx
export default function Footer() {
  // Displays:
  // - Company info
  // - Quick links (4 sections)
  // - Contact information
  // - Social media links
}
```

**Key Features:**
- 4-column layout
- Company branding
- Navigation links
- Contact details
- Social media links
- Copyright info

---

## Data Structure

### properties.json Format

```json
[
  {
    "id": 1,
    "title": "Property Name",
    "price": 1000000,
    "location": "City, State",
    "image": "https://example.com/image.jpg",
    "description": "Property description",
    "beds": 3,
    "baths": 2,
    "sqft": 2500
  }
]
```

---

## Page Flow

### Home Page (`/`)
```
Navbar
  ↓
Hero
  ↓
FeaturedProperties (displays 6 properties)
  ↓
Testimonials
  ↓
Footer
```

### Properties Page (`/properties`)
```
Navbar
  ↓
PropertyCard Grid (all 6 properties)
  ├─ PropertyCard
  ├─ PropertyCard
  ├─ PropertyCard
  ├─ PropertyCard
  ├─ PropertyCard
  └─ PropertyCard
  ↓
Footer
```

### About Page (`/about`)
```
Navbar
  ↓
Mission & Values Section
  ↓
Team Grid (4 members)
  ↓
Statistics Section
  ↓
Footer
```

### Contact Page (`/contact`)
```
Navbar
  ↓
Contact Form (Name, Email, Message)
  ↓
Contact Information Panel
  ├─ Address
  ├─ Phone
  ├─ Email
  └─ Hours
  ↓
Footer
```

---

## Styling Architecture

### TailwindCSS Utilities Used

**Layout:**
- `grid`, `flex` - Layout containers
- `max-w-7xl` - Content width constraint
- `mx-auto` - Center content
- `px-4`, `py-16` - Padding utilities

**Responsive:**
- `md:` - Tablet breakpoint (768px)
- `lg:` - Desktop breakpoint (1024px)
- `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` - Responsive grids

**Colors:**
- `bg-blue-600`, `text-blue-600` - Primary blue
- `bg-gray-900`, `text-gray-900` - Dark text
- `bg-white` - Light backgrounds
- `bg-gray-50` - Light gray sections

**Effects:**
- `shadow-md` - Medium shadow on cards
- `rounded-lg` - 8px border radius
- `transition` - Smooth transitions
- `hover:` - Hover states

**Spacing:**
- `gap-8` - Grid gaps
- `mb-4`, `mt-6` - Margin utilities
- `space-y-2`, `space-x-4` - Space between items

---

## Responsive Design Strategy

### Mobile First Approach
1. Base styles for mobile (320px)
2. `md:` prefix for tablets (768px+)
3. `lg:` prefix for desktop (1024px+)

### Grid Examples
```tailwindcss
/* 1 column on mobile, 2 on tablet, 3 on desktop */
grid-cols-1 md:grid-cols-2 lg:grid-cols-3

/* 1 column on mobile, 4 on desktop */
grid-cols-1 lg:grid-cols-4
```

---

## Interactive Features

### Navbar Mobile Menu
```jsx
const [isOpen, setIsOpen] = useState(false);

// Hamburger button toggles isOpen state
// Conditional rendering shows/hides mobile menu
{isOpen && <div>Mobile Menu</div>}
```

### Contact Form
```jsx
form.addEventListener('submit', (e) => {
  e.preventDefault();
  // Show success message
  // Reset form after 5 seconds
});
```

### Component Interactivity
- React `useState` hooks for state management
- Event handlers for user interactions
- Conditional rendering for UI toggles
- `client:load` directive loads React on page

---

## SEO & Meta Tags

Each page includes:
- `<meta charset="utf-8" />`
- `<meta name="viewport" content="width=device-width" />`
- `<title>` tags with page names
- Proper heading hierarchy (H1, H2, H3)

---

## Performance Optimizations

- **Astro Static Generation:** Pre-rendered HTML
- **React Hydration:** Only interactive components use React
- **CSS Optimization:** TailwindCSS purges unused styles
- **Image Optimization:** External image URLs with width/height
- **Code Splitting:** Components lazy-loaded as needed

---

## File Dependencies

```
index.astro
├── Navbar.jsx
├── Hero.jsx
├── FeaturedProperties.jsx
│   └── PropertyCard.jsx (mapped)
├── Testimonials.jsx
├── Footer.jsx
├── properties.json (imported)
└── global.css

properties.astro
├── Navbar.jsx
├── PropertyCard.jsx (mapped 6x)
├── Footer.jsx
└── properties.json (imported)

about.astro
├── Navbar.jsx
└── Footer.jsx

contact.astro
├── Navbar.jsx
└── Footer.jsx
```

---

## State Management

- **Navbar:** React `useState` for menu toggle
- **Contact Form:** Vanilla JavaScript event handling
- **No Global State:** Each component manages its own state
- **Props Passing:** Data flows from pages to components

---

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

---

## Bundle Size Estimate

- HTML: ~20KB (all 4 pages)
- CSS (TailwindCSS): ~45KB (gzipped)
- JavaScript (React): ~140KB (gzipped)
- Total: ~200KB (optimized production build)

---

**Last Updated:** December 6, 2025  
**Astro Version:** 4.16.19  
**React Version:** 18.2.0  
**TailwindCSS Version:** 3.3.0
