# Quick Start Guide

## 🚀 Getting Started

Your real estate website is ready to use!

### Development Server Status
✅ **Currently Running** on `http://localhost:4321/`

### Pages Available

1. **Home** → `http://localhost:4321/`
   - Hero section with CTAs
   - 6 featured properties
   - Client testimonials

2. **Properties** → `http://localhost:4321/properties`
   - All 6 properties in responsive grid
   - Detailed property cards
   - Property information (beds, baths, sqft, price)

3. **About** → `http://localhost:4321/about`
   - Company mission and values
   - Team member profiles
   - Company statistics

4. **Contact** → `http://localhost:4321/contact`
   - Functional contact form
   - Contact information
   - Business hours

---

## 📝 Available Commands

```bash
# Start development server (currently running)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🎨 Customization

### Edit Property Data
File: `src/data/properties.json`
- Add/remove properties
- Update prices, locations, descriptions
- Change bed/bath counts and square footage

### Change Colors
File: `tailwind.config.mjs`
- Update primary color (currently blue)
- Customize theme colors

### Edit Page Content
- Home: `src/pages/index.astro`
- Properties: `src/pages/properties.astro`
- About: `src/pages/about.astro`
- Contact: `src/pages/contact.astro`

### Add New Components
1. Create `.jsx` file in `src/components/`
2. Import in Astro page with `client:load`
3. Pass props and render

---

## 🏗️ File Organization

```
src/
├── pages/           # Astro pages (routes)
├── components/      # React components
├── data/           # JSON data files
└── styles/         # Global CSS
```

---

## 📱 Responsive Design

- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

All pages and components are fully responsive!

---

## 🚀 Production Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist/` folder to:
   - Vercel
   - Netlify
   - GitHub Pages
   - Any static hosting service

---

## 📦 Tech Stack

- **Framework:** Astro 4.x
- **UI Library:** React 18
- **Styling:** TailwindCSS 3.x
- **Build Tool:** Vite

---

## 💡 Tips

- All components use React `client:load` for interactivity
- TailwindCSS classes handle all styling
- Mobile menu automatically toggles on small screens
- Contact form shows success message on submit
- Images use Unsplash URLs (replace with your own)

---

## 📚 Resources

- [Astro Docs](https://docs.astro.build)
- [React Docs](https://react.dev)
- [TailwindCSS Docs](https://tailwindcss.com)

---

**Happy building! 🎉**
