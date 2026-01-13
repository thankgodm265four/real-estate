# 💻 Code Examples & Reference

## Quick Code Reference

### Adding a New Property

**File:** `src/data/properties.json`

```json
{
  "id": 7,
  "title": "Luxury Apartment",
  "price": 950000,
  "location": "San Francisco, CA",
  "image": "https://images.unsplash.com/photo-XXXXX?w=500&h=400&fit=crop",
  "description": "Beautiful luxury apartment in downtown area",
  "beds": 2,
  "baths": 2,
  "sqft": 1600
}
```

Properties automatically appear on:
- Home page (if you adjust FeaturedProperties limit)
- Properties page (displayed in grid)

---

### Creating a New Component

**File:** `src/components/MyComponent.jsx`

```jsx
import React from 'react';

export default function MyComponent({ title, content }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        {title}
      </h2>
      <p className="text-gray-600">
        {content}
      </p>
    </div>
  );
}
```

**Using in a Page:**

```astro
---
import MyComponent from '../components/MyComponent.jsx';
---

<MyComponent client:load title="Hello" content="This is my component" />
```

---

### Adding a New Page

**File:** `src/pages/newpage.astro`

```astro
---
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import '../styles/global.css';

const pageTitle = 'New Page - RealEstate';
---

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{pageTitle}</title>
  </head>
  <body>
    <Navbar client:load />
    
    <main class="min-h-screen py-12">
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-4xl font-bold text-gray-900">Welcome</h1>
        <p class="text-lg text-gray-600 mt-4">Page content here</p>
      </div>
    </main>

    <Footer client:load />
  </body>
</html>
```

New page will be available at: `/newpage`

---

### Common TailwindCSS Classes

#### Spacing
```html
<!-- Padding -->
<div class="p-4">All sides</div>
<div class="px-4">Horizontal</div>
<div class="py-8">Vertical</div>

<!-- Margin -->
<div class="m-4">All sides</div>
<div class="mt-8">Top only</div>
<div class="mb-4">Bottom only</div>
```

#### Colors
```html
<!-- Background -->
<div class="bg-blue-600">Blue background</div>
<div class="bg-gray-50">Light gray</div>

<!-- Text -->
<p class="text-blue-600">Blue text</p>
<p class="text-gray-600">Gray text</p>
```

#### Layout
```html
<!-- Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  <!-- Items -->
</div>

<!-- Flex -->
<div class="flex items-center justify-between">
  <!-- Items -->
</div>
```

#### Effects
```html
<!-- Shadow -->
<div class="shadow-md">Medium shadow</div>
<div class="shadow-lg">Large shadow</div>

<!-- Rounded -->
<div class="rounded-lg">8px corners</div>

<!-- Hover -->
<button class="hover:bg-blue-700">Hover effect</button>
```

#### Typography
```html
<!-- Size & Weight -->
<h1 class="text-4xl font-bold">Large heading</h1>
<p class="text-lg">Large paragraph</p>
<span class="text-sm">Small text</span>
```

---

### Responsive Design Examples

```html
<!-- Hidden on mobile, visible on tablet+ -->
<div class="hidden md:block">
  Desktop content
</div>

<!-- Responsive grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  <!-- Auto-adjusts columns -->
</div>

<!-- Responsive padding -->
<div class="px-4 md:px-8 lg:px-12">
  <!-- More padding on larger screens -->
</div>

<!-- Responsive text -->
<h1 class="text-2xl md:text-3xl lg:text-4xl">
  Heading grows on larger screens
</h1>
```

---

### React Hooks Usage

#### useState Hook
```jsx
import React, { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button 
        onClick={() => setCount(count + 1)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Increment
      </button>
    </div>
  );
}
```

#### Conditional Rendering
```jsx
export default function Toggle() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>
        Toggle
      </button>
      
      {isOpen && (
        <div className="bg-gray-100 p-4 mt-4">
          Hidden content
        </div>
      )}
    </>
  );
}
```

#### useEffect Hook (in Astro)
```jsx
import React, { useEffect, useState } from 'react';

export default function DataFetcher() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    // Runs after component mounts
    console.log('Component loaded');
  }, []);
  
  return <div>{/* Use data */}</div>;
}
```

---

### Form Handling Example

**HTML Form:**
```html
<form id="contactForm">
  <input type="text" name="name" required />
  <input type="email" name="email" required />
  <textarea name="message" required></textarea>
  <button type="submit">Send</button>
</form>
```

**JavaScript Handler:**
```javascript
const form = document.getElementById('contactForm');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const formData = new FormData(form);
  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');
  
  // Process form data
  console.log({ name, email, message });
  
  // Reset form
  form.reset();
  
  // Show success message
  alert('Message sent successfully!');
});
```

---

### Common Patterns

#### Card Component
```jsx
export default function Card({ title, image, description }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <img src={image} alt={title} className="w-full h-64 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}
```

#### Section Component
```jsx
export default function Section({ title, subtitle, children }) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-lg text-gray-600">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
```

#### Grid Layout
```jsx
export default function Grid({ items }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((item) => (
        <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
          {/* Item content */}
        </div>
      ))}
    </div>
  );
}
```

---

### Environment Variables (if needed)

**Create `.env.local` file:**
```
ASTRO_API_URL=https://api.example.com
PUBLIC_SITE_NAME=RealEstate
```

**Use in code:**
```javascript
const apiUrl = import.meta.env.ASTRO_API_URL;
const siteName = import.meta.env.PUBLIC_SITE_NAME;
```

---

### Build & Deploy Commands

```bash
# Development
npm run dev

# Production Build
npm run build

# Preview Build
npm run preview

# Check for errors
npm run astro check

# Format code (if eslint installed)
npm run lint

# Install dependencies
npm install

# Update packages
npm update
```

---

### Debugging Tips

```javascript
// Console logging
console.log('Value:', value);
console.error('Error:', error);

// Browser DevTools
// F12 to open developer tools
// Check console for errors
// Check network tab for requests
// Check elements tab for DOM

// Astro debugging
// Check terminal for build errors
// Check .astro/generated folder
// Enable verbose logging: astro dev --verbose
```

---

### Performance Tips

```jsx
// Good: Memoization
import { useMemo } from 'react';

function Component({ items }) {
  const sortedItems = useMemo(() => {
    return items.sort((a, b) => a.price - b.price);
  }, [items]);
  
  return <div>{/* Use sortedItems */}</div>;
}

// Good: Lazy loading images
<img 
  src={image} 
  alt="Description" 
  loading="lazy"
  width="500"
  height="400"
/>

// Good: Using client:load only when needed
<InteractiveComponent client:load />
```

---

### Common Errors & Solutions

| Error | Solution |
|-------|----------|
| Module not found | Check import path |
| Props undefined | Pass props from parent |
| State not updating | Use setState, not direct assignment |
| Classes not applying | Check TailwindCSS content paths |
| Server won't start | Check port 4321 is free |
| Build fails | Run `npm install` first |

---

### Useful Resources

```
Astro Docs: https://docs.astro.build
React Docs: https://react.dev
Tailwind Docs: https://tailwindcss.com
MDN Web Docs: https://developer.mozilla.org
```

---

**Last Updated:** December 6, 2025  
**Framework:** Astro 4.16.19  
**UI Library:** React 18.2.0  
**Styling:** TailwindCSS 3.3.0
