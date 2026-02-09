# Felipe UX Design System Specifications

> Design specifications extracted from reference for the felipe-ux template

## Color Palette

### Primary Colors
```css
--color-white: #FFFFFF;          /* Main background */
--color-black: #000000;          /* Main text & headings */
--color-neutral: #F7F7F7;        /* Soft section backgrounds */
```

### Accent Colors
```css
--color-orange: #D1510A;         /* Primary brand color (from hero) */
--color-dark-gray: #1A1A1B;      /* Button backgrounds */
```

## Typography

### Font Families
```css
--font-primary: 'Inter', sans-serif;         /* Clean sans-serif for body and UI */
--font-display: 'Helvetica Neue', Arial, sans-serif; /* Bold titles */
--font-serif: 'Playfair Display', serif;     /* Artistic italic emphasis */
```

### Font Sizes (Responsive)
```css
--text-hero: clamp(3rem, 10vw, 8rem);
--text-h1: clamp(2.5rem, 6vw, 5rem);
--text-h2: clamp(2rem, 4vw, 3.5rem);
--text-body: 1.125rem;
```

## Spacing & Layout
- **Base Unit**: 8px
- **Container**: 1440px max-width
- **Whitespace**: Large margins (120px+ between sections)
- **Grid**: 12-column foundation

## Component Styling
- **Buttons**:
  - Pill-shaped (border-radius: 100px)
  - Dark background with light text
  - Subtle hover transitions
- **Cards**:
  - High-quality image emphasis
  - Minimalist metadata below images
  - Aspect ratio: 4:5 or 1:1

---
**Template**: felipe-ux  
**Version**: 1.0.0
