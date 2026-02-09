# Felipe UX Animation Specs

## Theme: Premium Fluidity

### 1. Hero Entrance
- **Headline**: SplitText by words/chars.
  - Opacity 0 -> 1
  - Y: 50px -> 0
  - Stagger: 0.05s
  - Ease: `expo.out`
- **Subtext/Body**: 
  - Fade in with 0.5s delay.
- **Orange Element**:
  - Slide from bottom with an elastic out bounce.

### 2. Scroll Reveals (ScrollTrigger)
- **Sections**: As the user scrolls, titles should fade in from the left.
- **Project Cards**: Staggered reveal.
  - Scale: 0.9 -> 1
  - Opacity: 0 -> 1

### 3. Cursor Interaction (Optional but recommended)
- A rounded "invert" cursor that follows the mouse, expanding when hovering over projects or CTA buttons.

### 4. Interactive Components
- **Buttons**:
  - On hover: Background color slides in from left to right.
  - Arrow icon: Moves slightly (2-3px) to the right.

## JS Implementation Notes
- Use `gsap.timeline()` for sequences.
- Utilize `ScrollTrigger` for all entrance animations below the fold.
