# 📋 Component Code Reference Guide

## File Structure

```
src/
├── pages/
│   ├── index.astro              ← Landing Page (REDESIGNED)
│   ├── properties.astro         ← Properties Listing
│   ├── about.astro              ← About Page
│   └── contact.astro            ← Contact Page
│
├── components/
│   ├── Navbar.jsx               ← UPDATED (Transparent + Green)
│   ├── Hero.jsx                 ← UPDATED (Full Search Bar)
│   ├── PropertyCard.jsx          ← UPDATED (Modern Styling)
│   ├── FeaturedProperties.jsx    ← UPDATED (Enhanced)
│   ├── Testimonials.jsx          ← UPDATED (Green Accents)
│   └── Footer.jsx               ← UPDATED (EverGreen Branding)
│
├── data/
│   └── properties.json          ← 6 Sample Properties
│
└── styles/
    └── global.css               ← TailwindCSS
```

---

## Component Updates Summary

### 1️⃣ **Navbar.jsx** - Transparent Navigation

**Key Changes:**
- `fixed top-0 left-0 right-0 z-50` - Fixed positioning
- `bg-transparent` - See-through background
- `text-white` - White text throughout
- `bg-green-400 text-black` - Green Sign Up button
- Mobile responsive hamburger menu

**Props:** None (Client Component)

**State:**
- `isOpen` - Mobile menu toggle

**Example Usage:**
```jsx
<Navbar client:load />
```

---

### 2️⃣ **Hero.jsx** - Full-Screen Search Hero

**Key Changes:**
- Full screen height with background image
- Dark overlay for readability
- Property type filter pills (House, Apartment, Residential)
- Advanced search form with 4 filter inputs
- Black search button with rounded design

**Props:** None

**State:**
- `filters` - Search form data
- `selectedTypes` - Selected property types

**Features:**
- Toggle property type selection
- Form submission handler
- Responsive grid for search inputs
- Filter tag buttons

**Example Usage:**
```jsx
<Hero client:load />
```

---

### 3️⃣ **PropertyCard.jsx** - Modern Property Card

**Key Changes:**
- `rounded-xl` - More rounded corners
- `shadow-lg hover:shadow-2xl` - Enhanced shadows
- `hover:-translate-y-2` - Lift effect on hover
- `hover:scale-110` on image - Image zoom
- Black price badge instead of blue
- Green location icon
- Black buttons
- Larger typography

**Props:**
```jsx
property = {
  id: 1,
  title: "Modern Downtown Penthouse",
  price: 1250000,
  location: "Downtown Manhattan, NY",
  image: "url",
  description: "...",
  beds: 3,
  baths: 2,
  sqft: 2500
}
```

**Example Usage:**
```jsx
{properties.map((property) => (
  <PropertyCard key={property.id} property={property} />
))}
```

---

### 4️⃣ **FeaturedProperties.jsx** - Featured Grid

**Key Changes:**
- Larger heading (text-5xl)
- Enhanced spacing (py-20)
- Black button with rounded-full
- Better typography hierarchy

**Props:**
```jsx
properties = [] // Array of property objects
```

**Features:**
- Displays first 6 properties
- Responsive 3-column grid
- View All button links to /properties

**Example Usage:**
```jsx
<FeaturedProperties client:load properties={properties} />
```

---

### 5️⃣ **Testimonials.jsx** - Client Reviews

**Key Changes:**
- Gray background cards (bg-gray-50)
- Green border on images (border-4 border-green-400)
- Green role text (text-green-600)
- Larger star ratings
- Better spacing

**Props:** None (Static data)

**Features:**
- 3 testimonial cards
- 5-star ratings
- Client images
- Professional styling

**Example Usage:**
```jsx
<Testimonials client:load />
```

---

### 6️⃣ **Footer.jsx** - Company Footer

**Key Changes:**
- Brand name: "EverGreen"
- Green hover states (text-green-400)
- Emoji icons for contact info
- Better typography hierarchy
- Improved spacing

**Props:** None

**Features:**
- 4-column layout
- Quick links
- Services list
- Contact information
- Social media links

**Example Usage:**
```jsx
<Footer client:load />
```

---

### 7️⃣ **index.astro** - Landing Page

**Structure:**
```astro
---
// Imports
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import FeaturedProperties from '../components/FeaturedProperties.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Footer from '../components/Footer.jsx';
import properties from '../data/properties.json';
import '../styles/global.css';

const pageTitle = 'EverGreen - Build Your Future, One Property at a Time';
---

<!DOCTYPE html>
<html lang="en">
  <head>...</head>
  <body>
    <Navbar client:load />
    <Hero client:load />
    <FeaturedProperties client:load properties={properties} />
    <Testimonials client:load />
    <Footer client:load />
  </body>
</html>
```

---

## Color Scheme Reference

| Component | Element | Color | Class |
|-----------|---------|-------|-------|
| Navbar | Text | White | `text-white` |
| Navbar | Button | Green | `bg-green-400` |
| Hero | Overlay | Black | `bg-black bg-opacity-40` |
| Hero | Button | Black | `bg-black` |
| PropertyCard | Badge | Black | `bg-black` |
| PropertyCard | Icon | Green | `text-green-600` |
| PropertyCard | Button | Black | `bg-black` |
| Testimonials | Border | Green | `border-green-400` |
| Testimonials | Text | Green | `text-green-600` |
| Footer | Links | Gray | `text-gray-400` |
| Footer | Hover | Green | `hover:text-green-400` |

---

## Tailwind Classes Used

### Sizing
```
w-full, h-full, h-64, h-screen
min-h-screen, max-w-7xl
```

### Layout
```
flex, grid, space-y-*, gap-*
grid-cols-1, md:grid-cols-2, lg:grid-cols-3
```

### Spacing
```
p-4 to p-8, px-4 to px-8
py-16, py-20, mb-4 to mb-16
```

### Text
```
text-white, text-black, text-gray-*
text-sm, text-lg, text-xl, text-5xl
font-bold, font-semibold
```

### Effects
```
shadow-md, shadow-lg, shadow-2xl
rounded-lg, rounded-xl, rounded-full
hover:shadow-2xl, hover:-translate-y-2
transition, transition-all, duration-300
```

### Backgrounds
```
bg-white, bg-black, bg-gray-50
bg-green-400, bg-transparent
bg-opacity-40
```

---

## Running the Project

### Start Development Server
```bash
npm run dev
```
**URL:** http://localhost:4321/

### Build for Production
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

---

## Key Features Implemented

✅ Responsive navigation with mobile menu
✅ Full-screen hero with search functionality
✅ Property type filtering
✅ Advanced search with multiple filters
✅ Modern property cards with hover effects
✅ Featured properties grid
✅ Client testimonials
✅ Professional footer
✅ Mobile-first responsive design
✅ Modern color scheme (Black, White, Green)
✅ Smooth transitions and animations
✅ Professional typography
✅ Shadow and depth effects

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

---

## Performance

- Static site generation with Astro
- React components only hydrated on client
- TailwindCSS for optimized CSS
- Fast page loads
- Mobile optimized

---

**Last Updated:** December 6, 2024
**Status:** ✅ Live and Ready
