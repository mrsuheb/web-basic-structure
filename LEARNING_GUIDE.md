# Complete Learning Guide: Building Modern Websites with React + Bootstrap

This guide teaches you how to build responsive, modern websites from scratch using React, Bootstrap, and custom CSS.

---

## TABLE OF CONTENTS

1. [Project Setup](#project-setup)
2. [Project Structure](#project-structure)
3. [Component Architecture](#component-architecture)
4. [Bootstrap Basics](#bootstrap-basics)
5. [Custom CSS Strategy](#custom-css-strategy)
6. [Building a Hero Slider](#building-a-hero-slider)
7. [Building Cards with Learn More Modal](#building-cards-with-learn-more-modal)
8. [Common Patterns](#common-patterns)
9. [Step-by-Step Workflow](#step-by-step-workflow)

---

## PROJECT SETUP

### Step 1: Create a New React Project with Vite

```bash
npm create vite@latest my-website -- --template react
cd my-website
npm install
```

### Step 2: Install Bootstrap and React-Bootstrap

```bash
npm install bootstrap react-bootstrap react-router-dom
```

### Step 3: Import Bootstrap in Your App

In `src/main.jsx` (your entry point), add at the top:

```jsx
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/global.css'
```

This loads Bootstrap first, then your custom CSS (which can override Bootstrap if needed).

### Step 4: Start Development Server

```bash
npm run dev
```

---

## PROJECT STRUCTURE

Organize your project like this:

```
src/
├── components/              # Reusable parts (can be used on many pages)
│   ├── Navigation.jsx       # Header menu
│   ├── HeroSection.jsx      # Banner slider
│   ├── FeatureCard.jsx      # Card with Learn More
│   ├── CardDetailModal.jsx  # Popup that shows full details
│   └── Footer.jsx           # Footer
├── pages/                   # Full page components (one component per page)
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   └── Contact.jsx
├── styles/
│   ├── global.css           # Colors, fonts for WHOLE app
│   ├── app.css              # App-level layout
│   ├── navigation.css       # Navigation styles
│   ├── hero.css             # Hero slider styles
│   ├── cards.css            # Feature card styles
│   ├── footer.css           # Footer styles
│   ├── card-detail-modal.css # Modal popup styles
│   └── pages/               # Styles for each page
│       ├── home.css
│       ├── about.css
│       ├── services.css
│       └── contact.css
├── App.jsx                  # Main app routing
└── main.jsx                 # Entry point
```

**Why this structure?**
- Components are reusable
- Pages combine components
- Styles stay close to what they style
- Easy to find files

---

## COMPONENT ARCHITECTURE

### Principle: One File = One Job

Each component should do ONE thing well.

### Example: Feature Card Component

**Bad (tries to do too much):**
```jsx
function FeatureCard() {
  // Also handles user data
  // Also handles database calls
  // Also handles permissions
  // ❌ Too much responsibility
}
```

**Good (does one thing):**
```jsx
function FeatureCard({ icon, title, description, image }) {
  // Only displays a card
  // Parent (Home.jsx) handles data
  // ✅ Single responsibility
}
```

### Data Flow (Top to Bottom)

```
Home.jsx (has data)
  ↓ (passes via props)
FeatureCard.jsx (displays data)
  ↓ (user clicks Learn More)
CardDetailModal.jsx (shows detail in popup)
```

**Pattern:**
1. Parent component has the data in state
2. Parent passes data to children via props
3. Child renders the data
4. When user clicks, child tells parent (callback function)
5. Parent updates state
6. UI updates

---

## BOOTSTRAP BASICS

### What is Bootstrap?

Bootstrap is CSS framework that gives you:
- Ready-made components (buttons, cards, forms)
- Grid system (responsive layout)
- Utility classes (spacing, text alignment, etc.)
- Mobile-first responsive design

### React-Bootstrap

`react-bootstrap` is Bootstrap + React components (easier to use).

### Most Used Bootstrap Components

#### 1. Container (full-width responsive wrapper)
```jsx
import { Container } from 'react-bootstrap'

<Container>
  {/* Content stays within safe margins */}
</Container>
```

#### 2. Row + Col (grid for layouts)
```jsx
import { Row, Col } from 'react-bootstrap'

<Row>
  <Col md={6}>Left side (50% on medium screens)</Col>
  <Col md={6}>Right side (50% on medium screens)</Col>
</Row>
```

**Breakpoints:**
- `xs` - extra small (mobile, < 576px)
- `sm` - small (576px+)
- `md` - medium (768px+)
- `lg` - large (992px+)
- `xl` - extra large (1200px+)

**Example: Responsive 3 columns**
```jsx
<Row className="g-4">
  <Col md={6} lg={4}>Card 1</Col>
  <Col md={6} lg={4}>Card 2</Col>
  <Col md={6} lg={4}>Card 3</Col>
</Row>
```
- On mobile: stacks vertically (100% width)
- On tablets (md): 2 per row (md={6} means 50% width)
- On desktop (lg): 3 per row (lg={4} means 33% width)

#### 3. Button
```jsx
import { Button } from 'react-bootstrap'

<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline-light">Outline</Button>
```

#### 4. Card (container with padding)
```jsx
import { Card } from 'react-bootstrap'

<Card>
  <Card.Body>
    <Card.Title>Title</Card.Title>
    <Card.Text>Description</Card.Text>
  </Card.Body>
</Card>
```

#### 5. Modal (popup dialog)
```jsx
import { Modal, Button } from 'react-bootstrap'

<Modal show={isOpen} onHide={close}>
  <Modal.Header>Title</Modal.Header>
  <Modal.Body>Content</Modal.Body>
  <Modal.Footer>
    <Button onClick={close}>Close</Button>
  </Modal.Footer>
</Modal>
```

### Bootstrap Utility Classes

These add instant styling without writing CSS:

**Spacing (margin/padding):**
- `m-3` = margin 1rem
- `p-5` = padding 1.5rem
- `mb-4` = margin-bottom 1.5rem
- `py-5` = padding top + bottom 1.5rem (y = vertical)
- `me-3` = margin-right 1rem (e = end)

**Text:**
- `text-center` = text-align: center
- `text-white` = color: white
- `fw-bold` = font-weight: bold
- `fs-4` = font size (size 4)

**Display:**
- `d-flex` = display: flex
- `justify-content-center` = flex centering
- `align-items-center` = vertical center
- `gap-3` = gap: 1rem

**Sizing:**
- `h-100` = height: 100%
- `w-100` = width: 100%
- `mx-auto` = margin left+right auto (centers horizontally)

**Example using utilities:**
```jsx
<div className="d-flex justify-content-center align-items-center h-100 py-5">
  <h1 className="text-white fw-bold">Centered Title</h1>
</div>
```

---

## CUSTOM CSS STRATEGY

### Golden Rule

**Use Bootstrap for layout, use custom CSS for design/branding.**

### Where Custom CSS Goes

1. **Global variables** → `global.css`
2. **Component styling** → `component-name.css`
3. **Page styling** → `pages/page-name.css`

### Step 1: Global CSS (global.css)

Define all colors, fonts, and common variables here:

```css
:root {
  /* Colors */
  --primary-color: #FF8039;
  --secondary-color: #333;
  --light-bg: #f8f9fa;
  
  /* Fonts */
  --font-main: 'Open Sans', sans-serif;
  --font-heading: 'Montserrat', sans-serif;
  
  /* Spacing */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  --spacing-lg: 2rem;
  
  /* Border radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
}

/* Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Global fonts */
body {
  font-family: var(--font-main);
  color: var(--secondary-color);
  line-height: 1.6;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 700;
}
```

### Step 2: Component CSS (cards.css)

Style a specific component:

```css
.feature-card {
  background: #fff;
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 3rem;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-card-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
}
```

### Step 3: Using Global Variables in Components

In ANY component CSS, reference variables:

```css
.my-button {
  background-color: var(--primary-color);
  color: white;
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
}
```

### Combining Bootstrap + Custom CSS

```jsx
<div className="container py-5">           {/* Bootstrap: container, padding-y */}
  <h2 className="section-title mb-4">    {/* Custom: section-title, Bootstrap: mb-4 */}
    Why Choose Us?
  </h2>
  
  <div className="row g-4">                {/* Bootstrap: grid, gap */}
    {features.map(feature => (
      <div key={feature.id} className="col-md-6 col-lg-4">  {/* Bootstrap: responsive columns */}
        <div className="feature-card">    {/* Custom: card styling */}
          <p className="feature-card-text">{feature.description}</p>
        </div>
      </div>
    ))}
  </div>
</div>
```

---

## BUILDING A HERO SLIDER

### What is a Hero Slider?

A large banner that:
- Shows background images
- Rotates through multiple images
- Has prev/next navigation buttons
- Has indicator dots at bottom
- Auto-changes every 5 seconds

### Step 1: Component Setup

Create `src/components/HeroSection.jsx`:

```jsx
import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import '../styles/hero.css'

function HeroSection({ slides = [] }) {
  // 1. STATE: Keep track of current slide
  const [currentSlide, setCurrentSlide] = useState(0)

  // Default slides if none provided
  const defaultSlides = [
    {
      title: 'Slide 1',
      subtitle: 'First slide',
      image: 'https://example.com/image1.jpg'
    },
    {
      title: 'Slide 2',
      subtitle: 'Second slide',
      image: 'https://example.com/image2.jpg'
    }
  ]

  const slidesToShow = slides.length > 0 ? slides : defaultSlides
  const currentSlideData = slidesToShow[currentSlide]

  // 2. AUTO-ROTATE: Change slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesToShow.length)
    }, 5000)
    return () => clearInterval(timer)  // Cleanup
  }, [slidesToShow.length])

  // 3. NAVIGATION FUNCTIONS
  const prevSlide = () => {
    setCurrentSlide((prev) => 
      (prev - 1 + slidesToShow.length) % slidesToShow.length
    )
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesToShow.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <section className="hero-section">
      {/* Background image from current slide */}
      <div 
        className="hero-slider-background"
        style={{
          backgroundImage: `url(${currentSlideData.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="hero-overlay"></div>
      </div>

      {/* Content */}
      <Container className="hero-container">
        <Row className="align-items-center h-100">
          <Col md={12} className="hero-content text-center">
            <h1 className="hero-title">
              {currentSlideData.title}
            </h1>
            <p className="hero-subtitle">
              {currentSlideData.subtitle}
            </p>
          </Col>
        </Row>
      </Container>

      {/* Previous button */}
      <button className="hero-nav-btn hero-prev" onClick={prevSlide}>
        &#10094;
      </button>

      {/* Next button */}
      <button className="hero-nav-btn hero-next" onClick={nextSlide}>
        &#10095;
      </button>

      {/* Indicator dots */}
      <div className="hero-indicators">
        {slidesToShow.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSection
```

### Step 2: Hero CSS Styling

Create `src/styles/hero.css`:

```css
.hero-section {
  position: relative;
  min-height: 600px;
  overflow: hidden;
  color: #fff;
}

/* Background image container */
.hero-slider-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-size: cover;
  background-position: center;
  transition: background-image 1s ease-in-out;
  z-index: 0;
}

/* Dark overlay for text readability */
.hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  pointer-events: none;
}

/* Content wrapper */
.hero-container {
  position: relative;
  z-index: 2;
  height: 100%;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

/* Nav buttons (previous/next) */
.hero-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(255, 255, 255, 0.5);
  color: #333;
  border: none;
  font-size: 2rem;
  padding: 10px 18px;
  cursor: pointer;
  z-index: 3;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.hero-nav-btn:hover {
  background-color: rgba(255, 255, 255, 0.8);
  transform: translateY(-50%) scale(1.1);
}

.hero-prev {
  left: 20px;
}

.hero-next {
  right: 20px;
}

/* Indicator dots */
.hero-indicators {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  z-index: 3;
}

.indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  border: 2px solid rgba(255, 255, 255, 0.7);
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.indicator.active {
  background-color: #FF8039;
  border-color: #FF8039;
  transform: scale(1.3);
}

/* Responsive */
@media (max-width: 768px) {
  .hero-section {
    min-height: 400px;
  }
  
  .hero-title {
    font-size: 2rem;
  }
}
```

### Step 3: Use It In a Page

In `src/pages/Home.jsx`:

```jsx
import HeroSection from '../components/HeroSection'

function Home() {
  const slides = [
    {
      title: 'Welcome',
      subtitle: 'Amazing experiences await',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e9652f90?w=1920'
    },
    {
      title: 'Innovate',
      subtitle: 'Build better products',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920'
    }
  ]

  return (
    <div>
      <HeroSection slides={slides} />
      {/* Other page content */}
    </div>
  )
}
```

---

## BUILDING CARDS WITH LEARN MORE MODAL

### Architecture

```
Home.jsx (has card data)
  ↓
FeatureCard.jsx (displays card + button)
  ↓ (on Learn More click)
CardDetailModal.jsx (shows popup)
```

### Step 1: Feature Card Component

Create `src/components/FeatureCard.jsx`:

```jsx
import React, { useState } from 'react'
import { Card, Button } from 'react-bootstrap'
import CardDetailModal from './CardDetailModal'
import '../styles/cards.css'

function FeatureCard({ 
  icon, 
  title, 
  description, 
  image,           // Add image
  fullDescription  // Add full description for modal
}) {
  // STATE: Track if modal is open
  const [showModal, setShowModal] = useState(false)

  // Prepare card data to pass to modal
  const cardData = {
    icon,
    title,
    description,
    image,
    fullDescription: fullDescription || description
  }

  return (
    <>
      {/* The Card */}
      <Card className="feature-card h-100 border-0 shadow-sm">
        <Card.Body>
          {icon && <div className="feature-icon mb-3">{icon}</div>}
          <Card.Title className="feature-card-title">
            {title}
          </Card.Title>
          <Card.Text className="feature-card-text">
            {description}
          </Card.Text>
          {image ? (
            <Button 
              className="feature-card-link"
              onClick={() => setShowModal(true)}  {/* Open modal */}
              variant="link"
            >
              Learn More →
            </Button>
          ) : null}
        </Card.Body>
      </Card>

      {/* The Modal Popup */}
      <CardDetailModal 
        show={showModal}
        onHide={() => setShowModal(false)}  {/* Close modal */}
        card={cardData}
      />
    </>
  )
}

export default FeatureCard
```

### Step 2: Modal Component

Create `src/components/CardDetailModal.jsx`:

```jsx
import React from 'react'
import { Modal, Button } from 'react-bootstrap'
import '../styles/card-detail-modal.css'

function CardDetailModal({ show, onHide, card }) {
  if (!card) return null

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      {/* Modal header with close button */}
      <Modal.Header closeButton>
        <Modal.Title>{card.title}</Modal.Title>
      </Modal.Header>

      {/* Modal body with image + description */}
      <Modal.Body>
        {card.image && (
          <img 
            src={card.image} 
            alt={card.title} 
            className="modal-image mb-4 w-100"
          />
        )}
        <p className="modal-description">
          {card.fullDescription}
        </p>
      </Modal.Body>

      {/* Modal footer with close button */}
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default CardDetailModal
```

### Step 3: Modal CSS

Create `src/styles/card-detail-modal.css`:

```css
.modal-header-custom {
  background: linear-gradient(135deg, #FF8039 0%, #FF7725 100%);
  color: white;
  border: none;
}

.modal-header-custom .btn-close {
  filter: brightness(0) invert(1);
}

.modal-body-custom {
  padding: 2rem;
  background-color: #f8f9fa;
}

.modal-image {
  max-height: 400px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.modal-description {
  font-size: 1rem;
  line-height: 1.6;
  color: #333;
}
```

### Step 4: Use Cards In a Page

In `src/pages/Home.jsx`:

```jsx
import { Container, Row, Col } from 'react-bootstrap'
import FeatureCard from '../components/FeatureCard'

function Home() {
  const features = [
    {
      icon: '🚀',
      title: 'Fast',
      description: 'Super fast performance',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
      fullDescription: 'Our platform delivers blazing-fast speeds with optimized infrastructure and caching strategies.'
    },
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Stunning modern UI',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
      fullDescription: 'Carefully crafted interfaces that are both beautiful and functional.'
    }
    // Add more features
  ]

  return (
    <Container className="py-5">
      <Row className="g-4">
        {features.map((feature, index) => (
          <Col md={6} lg={4} key={index}>
            <FeatureCard
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              image={feature.image}
              fullDescription={feature.fullDescription}
            />
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Home
```

---

## COMMON PATTERNS

### Pattern 1: State Management (Parent-Child)

**Parent has data, passes to child:**

```jsx
// Parent (Home.jsx)
const [cards, setCards] = useState([...data])

return (
  <>
    {cards.map(card => (
      <FeatureCard key={card.id} {...card} />
    ))}
  </>
)

// Child (FeatureCard.jsx)
function FeatureCard(props) {
  return <Card>{props.title}</Card>
}
```

### Pattern 2: Conditional Rendering

**Show/hide elements based on state:**

```jsx
{isOpen && <Modal>...</Modal>}

{image ? <img src={image} /> : <p>No image</p>}

{items.length > 0 ? 
  <div>{items.map(...)}</div> : 
  <p>No items</p>
}
```

### Pattern 3: List Rendering

**Display many similar items:**

```jsx
{features.map((feature, index) => (
  <div key={index}>
    {feature.title}
  </div>
))}
```

**Always use `key` for lists!** React uses it to track items.

### Pattern 4: Event Handlers

**Functions that respond to user actions:**

```jsx
// Click
onClick={() => setOpen(!open)}

// Form input
onChange={(e) => setValue(e.target.value)}

// Form submit
onSubmit={(e) => {
  e.preventDefault()
  // Handle submission
}}
```

### Pattern 5: useEffect for Side Effects

**Run code when component loads or state changes:**

```jsx
// Run once on mount
useEffect(() => {
  // Fetch data
  console.log('Component loaded')
}, [])

// Run when 'count' changes
useEffect(() => {
  console.log('Count changed to:', count)
}, [count])

// Cleanup (run before unmount)
useEffect(() => {
  const timer = setInterval(() => {
    // Do something
  }, 1000)
  
  return () => clearInterval(timer)  // Cleanup
}, [])
```

---

## STEP-BY-STEP WORKFLOW

### For Building Any New Website

#### Phase 1: Plan (Paper + Pencil)

1. Sketch the layout
2. Identify components (Navigation, Hero, Cards, Footer)
3. Identify pages (Home, About, Contact)
4. List what data each component needs
5. Plan the color scheme

#### Phase 2: Setup

```bash
npm create vite@latest my-site -- --template react
cd my-site
npm install bootstrap react-bootstrap react-router-dom
```

#### Phase 3: Create Base Files

```
src/
├── components/
│   ├── Navigation.jsx
│   ├── Footer.jsx
│   └── Hero.jsx
├── pages/
│   ├── Home.jsx
│   └── About.jsx
├── styles/
│   ├── global.css
│   └── app.css
├── App.jsx
└── main.jsx
```

#### Phase 4: Global Styling

In `src/styles/global.css`, define:
- Colors
- Fonts
- Spacing
- Base element styles

```css
:root {
  --primary: #FF8039;
  --secondary: #333;
}

body {
  font-family: 'Open Sans', sans-serif;
}
```

#### Phase 5: Build Components One by One

1. Create component (e.g., FeatureCard.jsx)
2. Create its CSS (e.g., cards.css)
3. Test it on a page
4. Move to next component

#### Phase 6: Build Pages

1. Combine components on a page
2. Pass data to components via props
3. Add page-specific CSS if needed
4. Test responsiveness

#### Phase 7: Add Interactivity

1. Add state (useState)
2. Add event handlers (onClick, onChange)
3. Add modals/popups if needed
4. Test all features

#### Phase 8: Polish

1. Check all pages on mobile/tablet/desktop
2. Fix spacing/alignment issues
3. Optimize images
4. Test forms
5. Check accessibility

---

## HELPFUL TIPS

### Tip 1: Use Browser DevTools

```
Right-click → Inspect
```

Use this to:
- See what sizes elements are
- Test responsive breakpoints
- Inspect CSS classes
- Test changes in real-time

### Tip 2: Mobile-First Approach

Design for mobile first, then add bigger screens:

```css
.card {
  display: block;  /* Mobile: stacked */
}

@media (min-width: 768px) {
  .card {
    display: flex;  /* Tablet+: side by side */
  }
}
```

### Tip 3: Reuse Components

Don't copy-paste HTML. Make components:

```jsx
// Bad: Copy-pasting
<div>Card 1</div>
<div>Card 2</div>

// Good: Component
{data.map(item => <Card {...item} />)}
```

### Tip 4: Use Bootstrap Before Writing CSS

Before writing custom CSS, check if Bootstrap does it:

```jsx
// Good: Use Bootstrap
<div className="text-center py-5 mb-4">

// Avoid: Writing custom CSS for layout
<div className="my-custom-centered">
```

### Tip 5: CSS Variables = Super Powers

Change one variable, update entire theme:

```css
:root {
  --primary: #FF8039;
}

/* Now used everywhere */
.button { background: var(--primary); }
.text { color: var(--primary); }
```

Change `--primary` once, everything updates!

---

## NEXT STEPS

1. **Practice:** Build a small site (3-4 pages)
2. **Experiment:** Try different component layouts
3. **Style:** Create custom CSS for branding
4. **Deploy:** Use Vercel (free hosting)
5. **Learn:** Study React hooks deeper (useReducer, useContext)

---

## Resources

- [React Docs](https://react.dev)
- [Bootstrap Docs](https://getbootstrap.com)
- [React-Bootstrap Docs](https://react-bootstrap.github.io)
- [Vite Docs](https://vitejs.dev)

---

**You've got this! Build amazing websites!** 🚀
