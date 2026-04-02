# Modern React + Bootstrap Website

A fully responsive, modern website built with React 18, Bootstrap 5, and Vite. Easily stylable with custom CSS and highly customizable components.

## Features

✨ **Modern Stack**
- React 18 for UI
- Bootstrap 5 for responsive design
- Vite for fast development and builds
- React Router for navigation

🎨 **Customizable Design**
- Easy-to-customize CSS variables
- Component-based architecture
- Responsive grid system
- Smooth animations and transitions

📱 **Fully Responsive**
- Mobile-first design
- Tablet optimized
- Desktop perfect
- Touch-friendly navigation

⚡ **Performance**
- Fast build times with Vite
- Optimized bundle size
- Lazy loading ready
- SEO friendly

## Project Structure

```
website-react/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navigation.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   └── FeatureCard.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   └── Contact.jsx
│   ├── styles/             # CSS files
│   │   ├── global.css
│   │   ├── navigation.css
│   │   ├── hero.css
│   │   ├── cards.css
│   │   ├── footer.css
│   │   ├── app.css
│   │   └── pages/          # Page-specific styles
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
├── index.html
└── README.md
```

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The app will open at `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

## Customization

### CSS Variables
Edit the main CSS variables in `src/styles/global.css`:

```css
:root {
  --primary-color: #0d6efd;
  --secondary-color: #6c757d;
  /* ... more colors and spacing ... */
}
```

### Colors
Modify color schemes in:
- `src/styles/global.css` - Primary colors
- Individual page styles in `src/styles/pages/`
- Bootstrap theme in `package.json` dependencies

### Fonts
Change font families in `src/styles/global.css`:

```css
--font-family-base: 'Your Font', sans-serif;
```

### Styles Structure
- **Global styles** → `global.css`
- **Component styles** → Individual CSS files
- **Page styles** → `pages/` directory

## Pages & Components

### Home Page (`/`)
- Hero section banner
- Feature showcase grid
- Call-to-action section

### About Page (`/about`)
- Company information
- Mission, Vision, Values
- Team member showcase

### Services Page (`/services`)
- Service cards
- Pricing tables
- Feature descriptions

### Contact Page (`/contact`)
- Contact form
- Contact information cards
- Address, phone, email

## Components

### Navigation
- Responsive navbar
- Mobile menu toggle
- Active link highlighting

### HeroSection
- Eye-catching banner
- Call-to-action buttons
- Optional image support

### FeatureCard
- Icon support
- Title and description
- Learn more link

### Footer
- Multiple columns
- Quick links
- Social links

## Adding New Pages

1. Create component in `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`
3. Create page styles in `src/styles/pages/newpage.css`
4. Update navigation links if needed

## Styling Tips

### Adding Custom Styles
```jsx
// In your component
import '../styles/mycomponent.css'

// In the CSS file
.my-component {
  /* Your styles */
}
```

### Using Bootstrap Classes
```jsx
<div className="container">
  <div className="row g-4">
    <div className="col-md-6">Content</div>
  </div>
</div>
```

### CSS Variables
```css
/* Using variables */
.my-element {
  color: var(--primary-color);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-lg);
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

- Use React Router for client-side navigation
- Implement code splitting with React.lazy()
- Optimize images before adding
- Use CSS variables for consistent styling
- Minimize inline styles, use CSS classes

## Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Then drag the 'dist' folder to Netlify
```

### GitHub Pages
Update `package.json`:
```json
"homepage": "https://yourusername.github.io/repo-name",
"scripts": {
  "build": "vite build --base=/repo-name/",
  ...
}
```

## License

MIT License - feel free to use this template for your projects!

## Support

For questions or issues, please create an issue in the repository.

---

**Happy Coding!** 🚀
