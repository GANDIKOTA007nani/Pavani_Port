# Portfolio Setup Guide

Complete guide to set up and run the Pavani Karrothu portfolio website.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A code editor (VS Code recommended)
- Git (optional, for version control)

## 🚀 Quick Start

### 1. Project Structure

```
pavani-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── package.json
├── README.md
└── .gitignore
```

### 2. Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages:
- react & react-dom
- antd (Ant Design)
- styled-components
- framer-motion
- @ant-design/icons
- react-scripts

### 3. Start Development Server

```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 🎨 Customization Guide

### Changing Colors

The primary color scheme uses purple (`#6C63FF`). To change it:

1. Open `src/App.jsx`
2. Search for all instances of `#6C63FF` (primary color)
3. Replace with your desired color
4. Also update `#8B7FFF` (lighter shade)

Example color variables used:
- Primary: `#6C63FF`
- Primary Light: `#8B7FFF`
- Background: `#0A0E27`
- Secondary Background: `#1A1F3A`
- Text: `#E4E4E7`
- Muted Text: `#A1A1AA`

### Updating Personal Information

In `src/App.jsx`, find and update these sections:

**Hero Section:**
```javascript
<HeroTitle>Your Name</HeroTitle>
<HeroSubtitle>Your bio here...</HeroSubtitle>
```

**Stats:**
```javascript
<StatsGrid>
  <StatCard>
    <StatNumber>3+</StatNumber>
    <StatLabel>Years Experience</StatLabel>
  </StatCard>
  // Update numbers as needed
</StatsGrid>
```

**Skills Array:**
```javascript
const skills = [
  {
    icon: <CodeOutlined />,
    title: 'Frontend Development',
    tags: ['React.js', 'Next.js', ...] // Add/remove skills
  },
  // Add more skill categories
];
```

**Experience Array:**
```javascript
const experiences = [
  {
    title: 'Your Job Title',
    company: 'Company Name',
    date: 'Start Date - End Date',
    icon: '💼',
    achievements: [
      'Achievement 1',
      'Achievement 2',
    ]
  }
];
```

**Projects Array:**
```javascript
const projects = [
  {
    title: 'Project Name',
    date: 'Project Date',
    description: 'Project description...',
    tech: ['Tech1', 'Tech2']
  }
];
```

**Contact Information:**
```javascript
// Update email, phone, LinkedIn URLs in the contact section
<ContactCard onClick={() => window.location.href = 'mailto:your@email.com'}>
```

### Adding New Sections

To add a new section:

1. Create a new `Section` component:
```javascript
<Section id="new-section">
  <SectionHeader>
    <SectionLabel>Section Label</SectionLabel>
    <SectionTitle level={2}>Section Title</SectionTitle>
  </SectionHeader>
  {/* Your content here */}
</Section>
```

2. Add to navigation menu:
```javascript
const menuItems = [
  { key: 'about', label: 'About' },
  { key: 'new-section', label: 'New Section' },
  // ...
];
```

### Modifying Animations

Framer Motion animations are controlled through variants:

```javascript
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

// Apply to components
<motion.div
  initial="hidden"
  animate="visible"
  variants={fadeInUp}
>
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Vercel will auto-detect React and deploy

### Deploy to Netlify

1. Build your project: `npm run build`
2. Drag and drop the `build/` folder to [netlify.com](https://netlify.com)

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install gh-pages --save-dev
```

2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. Deploy:
```bash
npm run deploy
```

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is busy:
```bash
PORT=3001 npm start
```

### Module Not Found Errors

Try clearing cache and reinstalling:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

Ensure all dependencies are installed:
```bash
npm install --legacy-peer-deps
```

### Styling Issues

Check that styled-components is properly installed:
```bash
npm install styled-components
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔍 Performance Tips

1. **Image Optimization**: Compress images before adding
2. **Lazy Loading**: Use React.lazy() for code splitting
3. **Memoization**: Use React.memo() for expensive components
4. **Production Build**: Always deploy the production build

## 📚 Resources

- [React Documentation](https://react.dev/)
- [Ant Design Documentation](https://ant.design/)
- [Styled Components Docs](https://styled-components.com/)
- [Framer Motion Docs](https://www.framer.com/motion/)

## 💡 Tips

- Use the browser DevTools to inspect and modify styles in real-time
- Test on multiple devices and screen sizes
- Keep animations subtle for better performance
- Regularly update dependencies for security

## 🤝 Support

For issues or questions:
- Check the README.md
- Review Ant Design documentation
- Search for similar issues on Stack Overflow

---

Happy coding! 🚀
