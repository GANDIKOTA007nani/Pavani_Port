# Pavani Karrothu - Portfolio

A modern, animated portfolio website built with React, Ant Design, and styled-components.

## 🚀 Features

- **Modern Design**: Dark theme with animated gradients and smooth transitions
- **Responsive**: Fully responsive design for all devices
- **Animated**: Scroll-triggered animations using Framer Motion
- **Professional**: Showcases skills, experience, projects, and contact information
- **Performance**: Optimized for fast loading and smooth interactions

## 🛠️ Built With

- **React 18** - Modern React with hooks
- **Ant Design 5** - Enterprise-level UI design system
- **styled-components** - CSS-in-JS for component styling
- **Framer Motion** - Production-ready animation library

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📁 Project Structure

```
pavani-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── App.js           # Main application component
│   ├── index.js         # Entry point
│   └── index.css        # Global styles
├── package.json
└── README.md
```

## 🎨 Customization

### Colors
The color scheme is defined using CSS variables in styled-components:
- Primary: `#0A0E27` (Dark background)
- Secondary: `#1A1F3A` (Card background)
- Accent: `#6C63FF` (Purple accent)
- Text: `#E4E4E7` (Light text)

### Fonts
- Display font: **Playfair Display** (for headings)
- Body font: **DM Sans** (for content)

### Content
Edit the data in `App.js`:
- `skills` array - Add/modify skill categories
- `experiences` array - Update work experience
- `projects` array - Add/modify projects

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify

### GitHub Pages
```bash
npm run build
# Deploy the build folder to gh-pages branch
```

## 📱 Sections

1. **Hero** - Introduction with animated code window and stats
2. **Skills** - Categorized technical skills with hover effects
3. **Experience** - Professional experience timeline
4. **Projects** - Featured projects with descriptions and tech stacks
5. **Contact** - Contact information with clickable links

## 🎯 Performance

- Lazy loading for sections
- Optimized animations
- Responsive images
- Code splitting
- Production build optimization

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 👤 Author

**Pavani Karrothu**
- Email: Karrothupavani228@gmail.com
- LinkedIn: [Pavani Karrothu](https://www.linkedin.com/in/pavani-karrothu-8059a6257)
- Phone: +91 8142359228

---

Built with ❤️ using React and styled-components
