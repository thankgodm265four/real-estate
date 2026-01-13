# RealEstate Website

A modern, responsive real estate website built with **Astro**, **React**, and **TailwindCSS**.

## 🚀 Features

- **Responsive Design**: Mobile-first, fully responsive layout
- **Fast Performance**: Built with Astro for optimized static sites
- **React Components**: Interactive components for enhanced UX
- **TailwindCSS Styling**: Clean, modern styling with utility-first CSS
- **Property Listings**: Display properties in grid layout with detailed cards
- **Contact Form**: Functional contact form with validation
- **Multi-page**: Home, Properties, About, and Contact pages

## 📁 Project Structure

```
src/
├── pages/
│   ├── index.astro          # Home page
│   ├── properties.astro     # Properties listing page
│   ├── about.astro          # About page
│   └── contact.astro        # Contact page
├── components/
│   ├── Navbar.jsx           # Navigation bar
│   ├── Hero.jsx             # Hero section
│   ├── PropertyCard.jsx      # Property card component
│   ├── FeaturedProperties.jsx # Featured properties section
│   ├── Testimonials.jsx      # Testimonials section
│   └── Footer.jsx           # Footer component
├── data/
│   └── properties.json      # Sample property data
└── styles/
    └── global.css           # Global TailwindCSS styles
```

## 📦 Installation

1. **Clone or setup the project**
   ```bash
   cd realestate1
   npm install
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🏃 Running the Project

### Development Server
```bash
npm run dev
```
The site will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

## 📄 Pages

### Home (`/`)
- Navbar with navigation links
- Hero section with call-to-action
- Featured properties showcase (displays 3-6 properties)
- Client testimonials
- Footer with company info

### Properties (`/properties`)
- Responsive grid layout of all properties
- Property cards with:
  - Image
  - Price
  - Location
  - Description
  - Beds, Baths, Square Footage
  - View details button

### About (`/about`)
- Mission and values section
- Team member profiles
- Company statistics
- Company achievements

### Contact (`/contact`)
- Contact form (Name, Email, Message)
- Functional form submission with success message
- Contact information
- Business hours
- Quick links

## 🎨 Components

### Navbar
- Responsive navigation bar
- Mobile menu toggle
- Links to all pages

### Hero
- Large banner section
- Call-to-action buttons
- Gradient background

### PropertyCard
- Shows individual property details
- Image with price overlay
- Location information
- Property specs (beds, baths, sqft)
- View details button

### FeaturedProperties
- Grid layout for property showcase
- Displays up to 6 featured properties
- "View All Properties" button

### Testimonials
- Client testimonial cards
- Star ratings
- Client images
- Professional layout

### Footer
- Company information
- Quick links
- Services list
- Contact information
- Social media links

## 📊 Sample Data

The project includes 6 sample properties in `src/data/properties.json`:
1. Modern Downtown Penthouse - $1,250,000
2. Suburban Family Home - $550,000
3. Beachfront Villa - $2,100,000
4. Cozy Studio Apartment - $350,000
5. Mountain Lodge - $850,000
6. Urban Loft - $750,000

Each property includes:
- ID and title
- Price
- Location
- Image URL
- Description
- Beds, Baths, Square Footage

## 🎯 Technologies Used

- **Astro**: Static site generation and page routing
- **React**: Interactive component library
- **TailwindCSS**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **Autoprefixer**: Browser compatibility

## 🔧 Configuration Files

- `astro.config.mjs` - Astro configuration with React and Tailwind integration
- `tailwind.config.mjs` - TailwindCSS configuration
- `postcss.config.mjs` - PostCSS configuration
- `tsconfig.json` - TypeScript/JSX configuration
- `package.json` - Project dependencies and scripts

## 📱 Responsive Design

The website is fully responsive and works great on:
- Desktop (1024px and up)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎨 Styling

All styling is done with TailwindCSS utility classes:
- Color scheme: Blue primary with gray accents
- Rounded corners for modern look
- Shadow effects for depth
- Smooth transitions and hover effects
- Consistent spacing and padding

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For questions or issues, please contact:
- Email: info@realestate.com
- Phone: 1-800-REAL-EST

---

**Built with ❤️ using Astro, React, and TailwindCSS**
