# Skill Usage Guide - Webflow.engine

Detailed guide on how to use each of the 4 skills within the Webflow.engine environment.

## Overview

Webflow.engine orchestrates 4 specialized skills to create professional web templates. This guide explains how to effectively use each skill and how they work together.

---

## 1. visual-design-analyzer

**Location**: `c:\Users\jniet\OneDrive\Dokumenty\labs\.gemini\skills\visual-design-analyzer\`

### Purpose
Extract comprehensive design specifications from reference images (screenshots, mockups, Figma exports) and convert them into production-ready code specifications.

### When to Use
- Starting a new template with design references
- Analyzing competitor websites
- Converting design mockups to specifications
- Creating design systems from existing sites

### How to Use in Webflow.engine

#### Step 1: Prepare Design References
```powershell
# Add design images to template
cd templates/your-template/design/references/

# Add your design files:
# - hero-section.png
# - features-section.png
# - pricing-section.png
# etc.
```

#### Step 2: Invoke the Skill

**Prompt to AI Agent**:
```
Use the visual-design-analyzer skill to analyze the design references 
in design/references/ and extract complete design specifications.

Please analyze and extract:
1. Complete color palette (primary, secondary, accents, neutrals, gradients)
2. Typography system (fonts, sizes, weights, line-heights, letter-spacing)
3. Spacing system (margins, padding, gaps based on 8px grid)
4. Layout architecture (grid system, containers, breakpoints)
5. Component catalog (buttons, cards, forms, navigation, etc.)
6. Animation opportunities

Save all specifications to design/specifications/ with these files:
- color-palette.md
- typography-system.md
- spacing-system.md
- layout-architecture.md
- components-catalog.md
- design-tokens.css
```

#### Step 3: Review Output

The skill will generate detailed specifications in `design/specifications/`:

**color-palette.md** - Example:
```markdown
# Color Palette

## Primary Colors
- Primary: #667eea (Purple-blue)
- Primary Dark: #5568d3
- Primary Light: #7e8ff0

## Secondary Colors
- Secondary: #764ba2 (Deep purple)
- Accent: #f093fb (Pink)

## Neutral Colors
- Background Primary: #ffffff
- Background Secondary: #f8f9fa
- Text Primary: #1a1a2e
- Text Secondary: #6c757d

## Gradients
- Primary Gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%)
```

**design-tokens.css** - Example:
```css
:root {
  /* Colors */
  --color-primary: #667eea;
  --color-secondary: #764ba2;
  
  /* Typography */
  --font-primary: 'Inter', sans-serif;
  --text-h1: clamp(2rem, 4vw, 3rem);
  
  /* Spacing */
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
}
```

### Best Practices

✅ **DO**:
- Use high-quality reference images (1920px+ width)
- Include multiple breakpoints (desktop, tablet, mobile)
- Add style guides if available
- Organize references by section/page

❌ **DON'T**:
- Use low-resolution images
- Mix different design styles in one analysis
- Skip mobile views
- Forget to document edge cases

### Output Files

| File | Content |
|------|---------|
| `color-palette.md` | All colors with hex codes and usage |
| `typography-system.md` | Font families, sizes, weights, scales |
| `spacing-system.md` | Spacing scale and usage patterns |
| `layout-architecture.md` | Grid system, containers, breakpoints |
| `components-catalog.md` | All UI components with specs |
| `design-tokens.css` | CSS custom properties |

---

## 2. gsap-master-animator

**Location**: `c:\Users\jniet\OneDrive\Dokumenty\labs\.gemini\skills\gsap-master-animator\`

### Purpose
Create production-grade GSAP animations optimized for Webflow with advanced motion design capabilities.

### When to Use
- Adding scroll-triggered animations
- Creating hero section reveals
- Implementing parallax effects
- Building interactive hover effects
- Creating page transitions

### How to Use in Webflow.engine

#### Step 1: Review Design Specifications
```powershell
# Review design specs to understand animation needs
cat design/specifications/components-catalog.md
```

#### Step 2: Invoke the Skill

**Prompt to AI Agent**:
```
Use the gsap-master-animator skill to create GSAP animations for this template.

Based on the design specifications in design/specifications/, create:

1. Hero Section Animations:
   - Heading reveal (fade in from Y:60px)
   - Subheading reveal (fade in from Y:40px, stagger 0.3s)
   - CTA button (scale in from 0, bounce effect)
   - Hero image (scale from 1.1 with opacity)

2. Scroll-Triggered Animations:
   - Section reveals (fade + slide up, trigger at 80% viewport)
   - Feature cards (stagger reveal, 0.15s interval)
   - Testimonials (slide in from sides)

3. Interactive Elements:
   - Button hover effects (lift + shadow)
   - Card hover (scale 1.05, shadow increase)
   - Magnetic cursor effect on CTAs

4. Performance:
   - Target 60fps
   - Mobile-optimized (simplified animations)
   - Respect prefers-reduced-motion

Save all animation code to animations/scripts/ and documentation 
to animations/documentation/.
```

#### Step 3: Review Output

The skill will generate animation files in `animations/scripts/`:

**hero-animations.js** - Example:
```javascript
function heroAnimation() {
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' }
  });
  
  tl.from('[data-hero="heading"]', {
    y: 100,
    opacity: 0,
    duration: 1.2
  })
  .from('[data-hero="subheading"]', {
    y: 60,
    opacity: 0,
    duration: 1
  }, '-=0.8')
  .from('[data-hero="cta"]', {
    scale: 0,
    opacity: 0,
    duration: 0.8,
    ease: 'back.out(1.7)'
  }, '-=0.5');
  
  return tl;
}
```

**data-attributes.md** - Example:
```markdown
# Required Data Attributes

## Hero Section
- `data-hero="heading"` - Main heading
- `data-hero="subheading"` - Subheading
- `data-hero="cta"` - Call-to-action button

## Scroll Reveals
- `data-reveal` - Basic fade + slide up
- `data-stagger-item` - Items in stagger group
```

### Best Practices

✅ **DO**:
- Use `transform` and `opacity` (GPU-accelerated)
- Implement `requestAnimationFrame` for continuous animations
- Test on mobile devices
- Respect `prefers-reduced-motion`
- Use data attributes for targeting

❌ **DON'T**:
- Animate layout properties (`width`, `height`, `top`, `left`)
- Create overly complex animations
- Ignore mobile performance
- Forget to cleanup animations
- Use too many simultaneous animations

### Output Files

| File | Content |
|------|---------|
| `hero-animations.js` | Hero section timeline |
| `scroll-animations.js` | ScrollTrigger effects |
| `interactive-elements.js` | Hover/click interactions |
| `animation-init.js` | Initialization code |
| `data-attributes.md` | Required HTML attributes |
| `performance-notes.md` | Optimization details |

---

## 3. webflow-clientfirst-master

**Location**: `c:\Users\jniet\OneDrive\Dokumenty\labs\.gemini\skills\webflow-clientfirst-master\`

### Purpose
Build production-grade Webflow sites following Client-First v2 methodology with advanced SEO/performance optimization.

### When to Use
- Building complete Webflow implementations
- Creating Client-First compliant code
- Implementing SEO optimization
- Ensuring accessibility (WCAG 2.1 AA)
- Optimizing Core Web Vitals

### How to Use in Webflow.engine

#### Step 1: Gather Inputs
```powershell
# Ensure you have:
# - Design specifications (design/specifications/)
# - Animation code (animations/scripts/)
```

#### Step 2: Invoke the Skill

**Prompt to AI Agent**:
```
Use the webflow-clientfirst-master skill to build a complete Webflow 
implementation for this template.

Based on:
- Design specifications in design/specifications/
- Animations in animations/scripts/

Build the implementation in implementation/ with:

1. HTML Structure:
   - Semantic HTML5 elements
   - Client-First v2 naming (component_element_modifier)
   - Proper heading hierarchy (H1 → H6)
   - Data attributes for animations

2. CSS:
   - Design tokens from design-tokens.css
   - Client-First global classes
   - Component styles
   - Utility classes
   - Responsive breakpoints (Mobile: 479px, Tablet: 767px, Desktop: 991px)

3. JavaScript:
   - Integrate GSAP animations
   - Custom interactions
   - Webflow-compatible code

4. SEO:
   - Meta tags (title, description, OG, Twitter)
   - Structured data (Schema.org)
   - Semantic markup
   - Alt text on images
   - Canonical URLs

5. Accessibility:
   - WCAG 2.1 AA compliance
   - ARIA labels
   - Keyboard navigation
   - Focus indicators
   - Skip links

6. Performance:
   - Core Web Vitals optimization
   - Image lazy loading
   - Font display: swap
   - Critical CSS inline
   - Deferred JavaScript

Save to implementation/ and create webflow-integration-guide.md.
```

#### Step 3: Review Output

The skill will generate implementation files:

**implementation/html/index.html** - Example:
```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Title | Brand Name</title>
  <meta name="description" content="SEO description">
  <!-- More meta tags -->
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  
  <nav class="navbar" data-navbar>
    <div class="container navbar_container">
      <!-- Navigation -->
    </div>
  </nav>
  
  <main id="main-content">
    <section class="section_hero" data-animate="hero">
      <!-- Hero content -->
    </section>
  </main>
</body>
</html>
```

**implementation/css/global.css** - Example:
```css
:root {
  /* Design tokens from visual-design-analyzer */
  --color-primary: #667eea;
  --font-primary: 'Inter', sans-serif;
  --space-md: 1rem;
}

.container {
  width: 100%;
  max-width: var(--container-xl);
  margin-left: auto;
  margin-right: auto;
}
```

### Best Practices

✅ **DO**:
- Follow Client-First v2 strictly
- Use semantic HTML
- Implement all accessibility features
- Optimize images before adding
- Test on real devices
- Validate HTML/CSS

❌ **DON'T**:
- Use inline styles
- Skip accessibility attributes
- Ignore mobile breakpoints
- Forget SEO meta tags
- Use non-semantic elements
- Skip performance optimization

### Output Files

| File | Content |
|------|---------|
| `html/index.html` | Main page structure |
| `css/global.css` | Global styles and tokens |
| `css/components.css` | Component styles |
| `css/utilities.css` | Utility classes |
| `js/main.js` | Main JavaScript |
| `js/animations-integration.js` | GSAP integration |
| `webflow-integration-guide.md` | Webflow import instructions |
| `seo-checklist.md` | SEO validation |
| `accessibility-report.md` | Accessibility notes |

---

## 4. ai-agent-orchestrator

**Location**: `c:\Users\jniet\OneDrive\Dokumenty\labs\.gemini\skills\ai-agent-orchestrator\`

### Purpose
Orchestrate multiple specialized skills to deliver complete web development solutions with proper sequencing, validation, and quality control.

### When to Use
- Coordinating all skills for complete workflow
- Validating deliverables across all phases
- Ensuring quality standards
- Managing complex multi-phase projects

### How to Use in Webflow.engine

#### Step 1: Complete All Phases
```powershell
# Ensure you have completed:
# - Design analysis (visual-design-analyzer)
# - Animation creation (gsap-master-animator)
# - Implementation (webflow-clientfirst-master)
```

#### Step 2: Invoke the Skill

**Prompt to AI Agent**:
```
Use the ai-agent-orchestrator skill to validate and coordinate the 
complete template development.

Please perform:

1. Design Fidelity Validation:
   - Compare implementation against design references
   - Verify color accuracy (within 5% tolerance)
   - Check typography matching
   - Validate spacing consistency
   - Confirm component accuracy

2. Animation Quality Checks:
   - Test performance (60fps target)
   - Verify timing and easing
   - Check mobile responsiveness
   - Validate reduced-motion support

3. Code Quality Review:
   - Client-First v2 compliance
   - SEO implementation (meta tags, structured data)
   - Accessibility (WCAG 2.1 AA)
   - Performance (Core Web Vitals)

4. Integration Validation:
   - Design → Animations alignment
   - Animations → Implementation integration
   - Overall consistency

Generate a comprehensive quality assurance report with:
- Validation results
- Issues found
- Optimization recommendations
- Deployment readiness score
```

#### Step 3: Review Quality Report

The skill will generate:

**quality-assurance-report.md** - Example:
```markdown
# Quality Assurance Report

## Design Fidelity: ✅ EXCELLENT (98%)
- Colors: 100% match
- Typography: 100% match
- Spacing: 96% match (minor adjustments needed)
- Components: All present and accurate

## Animation Quality: ✅ EXCELLENT
- Performance: 60fps maintained
- Timing: Natural and purposeful
- Mobile: Appropriately simplified
- Reduced Motion: Supported

## Code Quality: ✅ EXCELLENT
- Client-First: Full compliance
- SEO: All requirements met
- Accessibility: WCAG 2.1 AA compliant
- Performance: Core Web Vitals green

## Deployment Readiness: 95%
Ready for deployment with minor optimizations.
```

### Best Practices

✅ **DO**:
- Run orchestrator after completing all phases
- Address all issues found
- Re-validate after fixes
- Use for final quality check

❌ **DON'T**:
- Skip orchestrator validation
- Ignore recommendations
- Deploy without addressing critical issues
- Rush through QA

### Output Files

| File | Content |
|------|---------|
| `quality-assurance-report.md` | Comprehensive QA report |
| `issues-found.md` | List of issues to fix |
| `optimization-recommendations.md` | Performance improvements |
| `deployment-checklist.md` | Pre-deployment tasks |

---

## Skill Orchestration Patterns

### Pattern 1: Complete Workflow (Recommended)

```
1. visual-design-analyzer
   ↓
2. gsap-master-animator
   ↓
3. webflow-clientfirst-master
   ↓
4. ai-agent-orchestrator (validation)
```

### Pattern 2: Iterative Refinement

```
1. visual-design-analyzer (initial)
   ↓
2. gsap-master-animator (basic)
   ↓
3. webflow-clientfirst-master (MVP)
   ↓
4. ai-agent-orchestrator (review)
   ↓
5. Refine based on feedback
   ↓
6. Repeat steps 2-5 as needed
```

### Pattern 3: Component-Focused

```
1. visual-design-analyzer (component only)
   ↓
2. gsap-master-animator (component animations)
   ↓
3. webflow-clientfirst-master (component build)
   ↓
4. Test in isolation
   ↓
5. Add to library
```

---

## Tips for Effective Skill Usage

### General Tips
1. **Be Specific**: Provide detailed prompts with clear requirements
2. **Review Output**: Always review generated files before proceeding
3. **Iterate**: Don't expect perfection on first run
4. **Document**: Keep notes on what works well

### Skill-Specific Tips

**visual-design-analyzer**:
- Provide multiple reference images
- Include style guides if available
- Specify any custom requirements

**gsap-master-animator**:
- Define performance targets upfront
- Specify mobile behavior preferences
- Request documentation

**webflow-clientfirst-master**:
- Emphasize Client-First compliance
- Specify SEO requirements
- Request accessibility features

**ai-agent-orchestrator**:
- Use for final validation
- Request specific checks
- Ask for actionable recommendations

---

## Troubleshooting

### Skill Not Producing Expected Output
1. Review skill documentation in `.gemini/skills/[skill-name]/SKILL.md`
2. Refine your prompt with more specific requirements
3. Provide additional context or examples
4. Break down complex requests into smaller tasks

### Skills Not Integrating Well
1. Use ai-agent-orchestrator to coordinate
2. Ensure output from one skill matches input expectations of next
3. Manually adjust intermediate outputs if needed
4. Document integration challenges for future reference

---

**Master these skills to build professional web templates efficiently!** 🎯
