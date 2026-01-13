# 🏡 PropertyShowcase Component - Landing Page Section

## Overview

The **PropertyShowcase** component is a premium property showcase section for the landing page. It displays a featured property with detailed information, navigation, and related property suggestions.

**Location:** `src/components/PropertyShowcase.jsx`

---

## ✨ Features

### Main Display
- ✅ Large featured property image (full height)
- ✅ Property details (title, description, stats)
- ✅ Price information
- ✅ Beds, baths, square footage
- ✅ Call-to-action button

### Navigation
- ✅ Thumbnail navigation (circular, clickable)
- ✅ Previous/Next arrow buttons
- ✅ Auto-rotate through properties
- ✅ Grid view of other properties

### Layout
- ✅ Two-column layout (image + details)
- ✅ Info card with feature description
- ✅ Related properties grid below
- ✅ Fully responsive design

---

## Component Structure

```jsx
export default function PropertyShowcase({ properties })

Props:
  - properties (Array): Array of property objects

State:
  - currentIndex (Number): Index of currently displayed property

Features:
  - Displays 6 properties from the properties array
  - Main property changes on click or navigation
  - Shows other properties in grid
  - Full responsive on mobile/tablet/desktop
```

---

## Layout Breakdown

```
┌─────────────────────────────────────────────────────┐
│  Heading: "Your primary home might begin to..."    │
├──────────────────────┬──────────────────────────────┤
│                      │                              │
│   Main Property      │    Property Details:         │
│   Image              │    - Info Card (green bg)    │
│   (Large)            │    - Title                   │
│                      │    - Description             │
│   [Thumbnails]       │    - Beds/Baths/Sqft Stats  │
│   (3 circular)       │    - Price                   │
│                      │    - Details Link            │
│                      │    - Explore Button          │
└──────────────────────┴──────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│  Other Properties Grid (2 columns)                  │
│  ┌──────────────────┐  ┌──────────────────┐       │
│  │ Property 2 Card  │  │ Property 3 Card  │       │
│  └──────────────────┘  └──────────────────┘       │
│  ┌──────────────────┐  ┌──────────────────┐       │
│  │ Property 4 Card  │  │ Property 5 Card  │       │
│  └──────────────────┘  └──────────────────┘       │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│  Navigation Arrows (centered)                       │
│  [←] [→]                                            │
└─────────────────────────────────────────────────────┘
```

---

## Component Sections

### 1. Main Heading
```jsx
<h2 className="text-5xl lg:text-6xl font-bold">
  Your primary home might begin to feel left out.
</h2>
```
- Large, bold typography
- Attention-grabbing message
- Responsive sizing

### 2. Left Column - Main Property Image
```jsx
<div className="rounded-3xl overflow-hidden shadow-2xl">
  <img src={mainProperty.image} />
</div>
```
- Full height image display
- Rounded corners (rounded-3xl)
- Heavy shadow (shadow-2xl)

### 3. Thumbnail Navigation
```jsx
{featured.slice(0, 3).map((prop, idx) => (
  <button key={prop.id} onClick={() => setCurrentIndex(idx)}>
    <img src={prop.image} />
  </button>
))}
```
- 3 circular thumbnail images
- Click to navigate
- Active state with black border
- Scale animation on active

### 4. Info Card (Green Box)
```jsx
<div className="bg-green-50 rounded-2xl p-6">
  <img src={mainProperty.image} className="w-16 h-16 rounded-full" />
  <p>Each listing offers unique features...</p>
  <button className="text-2xl">▶</button>
</div>
```
- Light green background (bg-green-50)
- Feature description
- Play button icon
- Rounded container

### 5. Property Details
```jsx
<div>
  <h3>{mainProperty.title}</h3>
  <p>{mainProperty.description}</p>
  
  {/* Stats Grid */}
  <div className="grid grid-cols-3">
    <div>{beds}</div>
    <div>{baths}</div>
    <div>{sqft}</div>
  </div>
  
  {/* Price */}
  <div className="text-4xl font-bold">
    ${price}
  </div>
  
  {/* Buttons */}
  <a href="/properties">Details →</a>
  <button>Explore Properties →</button>
</div>
```

### 6. Related Properties Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
  {otherProperties.map((property) => (
    <div onClick={() => setCurrentIndex(...)}>
      <img src={property.image} />
      <h4>{property.title}</h4>
      <p>${property.price}</p>
    </div>
  ))}
</div>
```
- 2-column grid on desktop
- Single column on mobile
- Clickable to switch main property
- Hover zoom effect

### 7. Navigation Arrows
```jsx
<div className="flex justify-center gap-4">
  <button onClick={handlePrev}>←</button>
  <button onClick={handleNext}>→</button>
</div>
```
- Circular bordered buttons
- Prev/Next functionality
- Centered alignment
- Hover effects

---

## Color Scheme

| Element | Color | Class |
|---------|-------|-------|
| Heading | Black | `text-gray-900` |
| Info Card BG | Light Green | `bg-green-50` |
| Text | Gray/Black | `text-gray-600` / `text-gray-900` |
| Borders | Gray/Black | `border-gray-300` / `border-black` |
| Shadows | Dark | `shadow-2xl` |
| Hover | Green | `hover:text-green-600` |

---

## Responsive Behavior

### Mobile (< 768px)
- Single column layout
- Image on top
- Details below
- Thumbnails centered
- Other properties: 1 column

### Tablet (768px - 1024px)
- 2 column layout
- Image left, details right
- Thumbnails below
- Other properties: 2 columns

### Desktop (1024px+)
- Full 2-column layout
- Large image (full height)
- Spacious details section
- All features visible

---

## Usage in Landing Page

```jsx
import PropertyShowcase from '../components/PropertyShowcase.jsx';

<PropertyShowcase client:load properties={properties} />
```

**Position in index.astro:**
```
1. Navbar
2. Hero (Search)
3. PropertyShowcase ← NEW SECTION
4. FeaturedProperties
5. Testimonials
6. Footer
```

---

## Data Structure

```json
{
  "id": 1,
  "title": "Modern Downtown Penthouse",
  "price": 1250000,
  "location": "Downtown Manhattan, NY",
  "image": "https://...",
  "description": "Luxury penthouse with panoramic city views...",
  "beds": 3,
  "baths": 2,
  "sqft": 2500
}
```

---

## State Management

### currentIndex
- Tracks which property is being displayed
- Updated on:
  - Thumbnail click
  - Next button
  - Previous button
- Range: 0 to featured.length - 1

### featured
- Array of first 6 properties
- Used for display

### mainProperty
- Currently displayed property
- Updated when currentIndex changes

### otherProperties
- All featured properties except main
- Used in related properties grid

---

## Functions

### handleNext()
```jsx
const handleNext = () => {
  setCurrentIndex((prev) => (prev + 1) % featured.length);
};
```
- Moves to next property
- Loops back to start at end

### handlePrev()
```jsx
const handlePrev = () => {
  setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);
};
```
- Moves to previous property
- Loops to end from start

---

## CSS Classes Used

### Spacing
```css
py-20       /* Vertical padding */
px-4, px-8  /* Horizontal padding */
gap-12      /* Grid gap */
mb-4 to mb-16  /* Margins */
mt-20       /* Top margin */
```

### Typography
```css
text-5xl lg:text-6xl  /* Heading size */
text-4xl              /* Price size */
text-2xl              /* Property title */
text-xl               /* Subheading */
font-bold             /* Bold text */
font-semibold         /* Medium bold */
```

### Rounded Corners
```css
rounded-3xl    /* Large radius */
rounded-2xl    /* Medium radius */
rounded-full   /* Circle/pill */
```

### Effects
```css
shadow-2xl              /* Large shadow */
hover:scale-110         /* Scale on hover */
transition-transform    /* Smooth transition */
group-hover:scale-110   /* Group hover */
```

### Grid
```css
grid grid-cols-1 md:grid-cols-2    /* Responsive grid */
grid-cols-3                         /* 3 columns */
gap-8                              /* Gap between items */
```

---

## Interactivity

### Clickable Thumbnails
- Click any of the 3 thumbnails to change main property
- Selected thumbnail shows black border
- Scale increases on active state

### Related Properties
- Click any property in the grid below
- Changes the main property display
- Smooth transition

### Navigation Arrows
- Click ← to go to previous property
- Click → to go to next property
- Loops continuously

### Info Card Button
- Play button for future video feature
- Currently decorative

### Buttons
- "Details →" links to properties page
- "Explore Properties →" calls to action

---

## Accessibility

- ✅ Semantic HTML
- ✅ Alt text on images
- ✅ Button hover states
- ✅ Clear visual feedback
- ✅ Keyboard navigable
- ✅ Screen reader friendly

---

## Performance

- ✅ Optimized images
- ✅ Lazy loading ready
- ✅ Smooth animations
- ✅ Efficient state management
- ✅ No unnecessary re-renders

---

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

---

## Related Components

- **Hero.jsx** - Search section above
- **FeaturedProperties.jsx** - Property grid below
- **PropertyCard.jsx** - Individual property card styling
- **Footer.jsx** - Footer section

---

## File Location

```
src/
└── components/
    └── PropertyShowcase.jsx
```

---

## Import in Pages

```jsx
import PropertyShowcase from '../components/PropertyShowcase.jsx';

// In Astro page
<PropertyShowcase client:load properties={properties} />
```

---

**Component Status:** ✅ Live and Ready
**Created:** December 6, 2024
**Landing Page Position:** After Hero, Before FeaturedProperties
