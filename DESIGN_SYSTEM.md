# 🎨 Component Overview - Modern Design

## Landing Page Layout

```
┌─────────────────────────────────────────────┐
│  NAVBAR (Transparent with white text)       │
│  - Logo: EverGreen                          │
│  - Links: Home | Property List | About | Us │
│  - Language: Eng                            │
│  - CTA: Sign Up (Green Button)              │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  HERO SECTION (Full Screen)                 │
│  ┌─────────────────────────────────────┐   │
│  │  Background Image with Dark Overlay  │   │
│  │                                      │   │
│  │  Filter Pills: [House] [Apartment]  │   │
│  │  [Residential]                      │   │
│  │                                      │   │
│  │  Main Heading:                      │   │
│  │  "Build Your Future,               │   │
│  │   One Property at a Time"          │   │
│  │                                      │   │
│  │  Description Text                  │   │
│  │                                      │   │
│  │  ┌──────────────────────────────┐   │   │
│  │  │  SEARCH BOX                  │   │   │
│  │  │  [Looking] [Price] [Location]│   │   │
│  │  │  [Rooms]                     │   │   │
│  │  │  Filter: [City] [House] ...  │   │   │
│  │  │  [Search Properties Button]  │   │   │
│  │  └──────────────────────────────┘   │   │
│  └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  FEATURED PROPERTIES SECTION                │
│  "Featured Properties"                      │
│  [Description]                              │
│                                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │          │ │          │ │          │  │
│  │ Property │ │ Property │ │ Property │  │
│  │ Card 1   │ │ Card 2   │ │ Card 3   │  │
│  │          │ │          │ │          │  │
│  └──────────┘ └──────────┘ └──────────┘  │
│                                             │
│  [View All Properties Button (Black)]      │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  TESTIMONIALS SECTION                       │
│  "What Our Clients Say"                     │
│                                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ ⭐⭐⭐⭐⭐ │ │ ⭐⭐⭐⭐⭐ │ │ ⭐⭐⭐⭐⭐ │  │
│  │ [Photo]  │ │ [Photo]  │ │ [Photo]  │  │
│  │ Quote    │ │ Quote    │ │ Quote    │  │
│  │ Name     │ │ Name     │ │ Name     │  │
│  │ Role     │ │ Role     │ │ Role     │  │
│  └──────────┘ └──────────┘ └──────────┘  │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  FOOTER (Dark Background)                   │
│  - Links, Services, Contact Info           │
│  - Copyright & Social Links                │
└─────────────────────────────────────────────┘
```

## Component Details

### Navbar
```jsx
Features:
- Fixed positioning at top
- Transparent background
- White text
- Green CTA button
- Mobile responsive menu
- Language selector
- Smooth hover transitions
```

### Hero Section
```jsx
Features:
- Full screen background
- Dark overlay for contrast
- Property type filters (pills)
- Large bold heading
- Search bar with 4 inputs
- Filter tag selection
- Black search button
- Form submission handler
```

### Property Card
```jsx
┌─────────────────────┐
│     Image (264px)   │
│  ┌───────────────┐  │
│  │ $X.XM BADGE  │  │
│  └───────────────┘  │
├─────────────────────┤
│ Property Title      │
│ 📍 Location        │
│ Description...     │
├─────────────────────┤
│ 3 Beds | 2 Bath | K │
├─────────────────────┤
│ [View Details Btn] │
└─────────────────────┘
```

### Testimonial Card
```jsx
┌─────────────────────┐
│   [👤 Image]        │
│   ⭐⭐⭐⭐⭐        │
│  "Quote text..."    │
│                     │
│   Name              │
│   Role (Green)      │
└─────────────────────┘
```

## Color Reference Guide

### Primary Colors
```css
Black:          #000000 (bg-black, text-black)
White:          #FFFFFF (bg-white, text-white)
Green Primary:  #4ade80 (bg-green-400)
```

### Secondary Colors
```css
Gray-50:        #f9fafb (bg-gray-50)
Gray-600:       #4b5563 (text-gray-600)
Gray-900:       #111827 (text-gray-900)
Gray-800:       #1f2937 (border-gray-800)
```

### Accent Colors
```css
Green Accent:   #16a34a (text-green-600)
Yellow Stars:   #fbbf24 (text-yellow-400)
```

## CSS Utilities Used

### Rounded Corners
```
rounded-lg      (0.5rem)
rounded-xl      (0.75rem)
rounded-full    (9999px - pills/buttons)
```

### Shadows
```
shadow-md       (light shadow)
shadow-lg       (medium shadow)
shadow-2xl      (heavy shadow on hover)
```

### Spacing
```
py-16, py-20    (vertical padding)
px-4 to px-8    (horizontal padding)
gap-8           (grid gaps)
mb-4, mb-6      (margins)
```

### Typography
```
text-5xl        (landing page title)
text-4xl        (section titles)
text-2xl        (card titles)
text-xl         (subheadings)
font-bold       (headings)
font-semibold   (CTAs)
```

### Responsive Classes
```
hidden md:flex       (hide on mobile, show on desktop)
grid-cols-1 md:grid-cols-2 lg:grid-cols-3  (responsive grid)
block md:hidden      (show on mobile, hide on desktop)
```

## Hover & Interaction Effects

### Cards
```
hover:shadow-2xl     (increased shadow)
hover:-translate-y-2 (lift effect)
transition-all duration-300
```

### Buttons
```
hover:bg-green-500   (green buttons)
hover:bg-gray-800    (black buttons)
transition            (smooth color change)
```

### Links
```
hover:text-green-400 (footer links)
transition          (smooth color change)
```

## Responsive Breakpoints

```
Mobile:        < 768px   (default)
Tablet:        768px     (md:)
Desktop:       1024px    (lg:)
```

## Search Bar Structure

```
Looking for    Price       Location    Rooms
[Input]        [Select]    [Select]    [Select]

Filter: [City] [House] [Residential] [Apartment]

[Search Properties Button]
```

---

**Design System Version:** 1.0
**Last Updated:** 2024
**Status:** Active
