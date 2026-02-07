# Design Specifications - Ecommerce JN

Extracted from reference images in `references/`.

## 1. Color Palette

- **Background Primary**: `#FFFFFF` (White)
- **Text Primary**: `#000000` (Black)
- **Background Secondary**: `#F8F9FA` (Off-white / Light Grey)
- **Footer Background**: `#1A1A1A` (Dark Grey)
- **Accent**: `#000000` (Black buttons)
- **Surface**: `#FFFFFF`

## 2. Typography

- **Font Family**: 'Manrope', sans-serif (matched from previous session, fits the modern editorial style)
- **H1 (Hero Heading)**: `clamp(3rem, 8vw, 6rem)` / Bold / Uppercase / -0.02em
- **H2 (Section Heading)**: `clamp(2rem, 5vw, 3.5rem)` / Bold
- **Body Text**: `1rem` (16px) / 400 weight / 1.6 line-height

## 3. Spacing System (8px grid)

- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **2xl**: 48px
- **3xl**: 64px
- **Section Padding**: `120px 0` (Desktop), `64px 0` (Mobile)

## 4. Components

### Navigation (Navbar)
- Height: 80px
- Padding: `0 5%`
- Alignment: Logo left, Links center, Icons right.

### Button Primary
- Background: Black
- Text: White
- Radius: 50px (Pill)
- Padding: 0.8rem 2rem

### Sidebar Socials
- Position: Fixed Left Center
- Orientation: Vertical

## 5. Animation (GSAP)
- **Triggers**: [data-animate="hero"], [data-reveal]
- **Sequence**: Fade in + Slide Up (40px)
- **Stagger**: 0.2s for grid items.

---
Validated by: visual-design-analyzer
