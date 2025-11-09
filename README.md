#  DriveElite - Premium Car Dealership Website

A modern, responsive car dealership website with auto-sliding carousel, dark/light mode, and smooth animations.





##  Tech Stack

- **React 19.1.1** - Modern UI library
- **Vite 7.1.14** - Next-generation build tool
- **Tailwind CSS 4.1.17** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Font Awesome** - Professional icons

---

##  Quick Start

### Installation

```bash
# Navigate to project
cd Car-Elite

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit: **http://localhost:3000**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
Car-Elite/
├── public/              # Static assets (car images)
├── src/
│   ├── components/      # React components
│   ├── context/         # Theme context
│   ├── App.jsx          # Main app
│   └── main.jsx         # Entry point
├── tailwind.config.ts   # Tailwind configuration
└── vite.config.js       # Vite configuration
```

---



##  Pages & Sections

1. **Hero** - Auto-sliding carousel with 3 car images
2. **Services** - New & Used Cars, Financing, Trade-In
3. **Testimonials** - Customer reviews with ratings
4. **Contact** - Showroom address, email, phone
5. **Footer** - Links and social media

---



---

##  Images

Place your car images in the `public/` folder:
- `mwicar1.jpeg` - Hero slide 1 & Services
- `mwicar2.jpeg` - Hero slide 2 & Contact background
- `mwicar3.jpeg` - Hero slide 3 & Services

---

##  Key Features Explained

### Auto-Sliding Carousel
- Changes slides every 5 seconds
- Manual navigation with arrows
- Dot indicators for direct access
- Smooth fade transitions
mode

### Scroll Animations
- Fade-in effects
- Slide-in from sides
- Staggered item animations
- Triggers once on scroll
