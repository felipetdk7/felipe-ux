# Workflow Guide - Webflow.engine

Complete step-by-step guide for developing web templates using the 4-skill orchestration system.

## Overview

The Webflow.engine workflow is designed to take you from design concept to production-ready Webflow site through 4 distinct phases, each powered by a specialized AI skill.

## Prerequisites

- Design reference images (screenshots, mockups, Figma exports)
- Basic understanding of web development
- Access to the 4 skills in `.gemini/skills/`

## Complete Workflow

### Phase 1: Template Initialization

#### Step 1.1: Generate Template Structure

```powershell
# Navigate to Webflow.engine
cd c:\Users\jniet\OneDrive\Dokumenty\labs\Webflow.engine

# Create new template
.\scripts\new-template.ps1 -TemplateName "your-template-name"

# Navigate to template
cd templates\your-template-name
```

**Output**: Complete directory structure with placeholder files

#### Step 1.2: Add Design References

```powershell
# Add design images to design/references/
# Supported formats: PNG, JPG, WebP, SVG
# Recommended: High-resolution images (1920px+ width)
```

**Best Practices**:
- Include desktop, tablet, and mobile views
- Add multiple pages if multi-page template
- Include style guides or design systems if available
- Organize by page/section (e.g., `hero.png`, `features.png`)

---

### Phase 2: Design Analysis

#### Step 2.1: Invoke visual-design-analyzer Skill

**Prompt to AI Agent**:
```
Use the visual-design-analyzer skill to analyze the design references 
in design/references/ and extract complete design specifications. 
Save the output to design/specifications/.
```

**What the Skill Does**:
1. Analyzes design reference images
2. Extracts color palette (primary, secondary, accents, neutrals, gradients)
3. Identifies typography system (fonts, sizes, weights, line-heights)
4. Documents spacing system (margins, padding, gaps, grid)
5. Maps layout architecture (containers, breakpoints, grids)
6. Catalogs components (buttons, cards, forms, navigation, etc.)
7. Notes animation opportunities

**Expected Output in `design/specifications/`**:
- `color-palette.md` - Complete color system with hex codes
- `typography-system.md` - Font families, sizes, weights, scales
- `spacing-system.md` - Spacing scale and usage patterns
- `layout-architecture.md` - Grid system, containers, breakpoints
- `components-catalog.md` - All UI components with specifications
- `design-tokens.css` - CSS custom properties for design system

#### Step 2.2: Review Specifications

```powershell
# Review extracted specifications
cat design/specifications/color-palette.md
cat design/specifications/typography-system.md
# etc.
```

**Validation Checklist**:
- [ ] All colors extracted accurately
- [ ] Typography scale matches design
- [ ] Spacing system is consistent
- [ ] All components identified
- [ ] Responsive breakpoints defined

---

### Phase 3: Animation Creation

#### Step 3.1: Invoke gsap-master-animator Skill

**Prompt to AI Agent**:
```
Use the gsap-master-animator skill to create GSAP animations based on 
the design specifications in design/specifications/. Focus on:
- Hero section reveal sequence
- Scroll-triggered section animations
- Interactive hover effects
- Page load animations

Save all animation code to animations/scripts/.
```

**What the Skill Does**:
1. Reviews design specifications
2. Plans animation architecture
3. Creates GSAP timeline sequences
4. Implements ScrollTrigger effects
5. Adds interactive animations
6. Optimizes for performance (60fps)
7. Ensures mobile responsiveness
8. Generates documentation

**Expected Output in `animations/scripts/`**:
- `hero-animations.js` - Hero section timeline
- `scroll-animations.js` - ScrollTrigger effects
- `interactive-elements.js` - Hover/click interactions
- `page-transitions.js` - Page load/transition animations
- `animation-init.js` - Initialization and setup

**Expected Output in `animations/documentation/`**:
- `animation-guide.md` - Usage instructions
- `data-attributes.md` - Required HTML attributes
- `performance-notes.md` - Optimization details

#### Step 3.2: Test Animations

Create a simple HTML test file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Animation Test</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
</head>
<body>
  <!-- Add test elements with data attributes -->
  <div data-animate="fade-in">Test Element</div>
  
  <script src="animations/scripts/animation-init.js"></script>
</body>
</html>
```

**Validation Checklist**:
- [ ] Animations run smoothly (60fps)
- [ ] ScrollTrigger works correctly
- [ ] Mobile animations are appropriate
- [ ] No console errors
- [ ] Performance is acceptable

---

### Phase 4: Webflow Implementation

#### Step 4.1: Invoke webflow-clientfirst-master Skill

**Prompt to AI Agent**:
```
Use the webflow-clientfirst-master skill to build a complete Webflow 
implementation based on:
- Design specifications in design/specifications/
- Animations in animations/scripts/

Build the implementation in implementation/ following Client-First v2 
conventions. Include:
- Semantic HTML structure
- Client-First CSS with design system
- Integrated GSAP animations
- SEO optimization (meta tags, structured data)
- Accessibility features (WCAG 2.1 AA)
- Performance optimization (Core Web Vitals)
```

**What the Skill Does**:
1. Creates semantic HTML structure
2. Applies Client-First v2 naming conventions
3. Builds CSS with design system (custom properties)
4. Integrates GSAP animations
5. Adds SEO meta tags and structured data
6. Implements accessibility features
7. Optimizes for Core Web Vitals
8. Generates Webflow integration guide

**Expected Output in `implementation/html/`**:
- `index.html` - Main page structure
- `[page-name].html` - Additional pages

**Expected Output in `implementation/css/`**:
- `global.css` - Global styles and design tokens
- `components.css` - Component styles
- `utilities.css` - Utility classes
- `responsive.css` - Media queries

**Expected Output in `implementation/js/`**:
- `main.js` - Main JavaScript
- `animations-integration.js` - GSAP integration
- `webflow-custom-code.html` - Code for Webflow custom code areas

**Expected Output in `implementation/`**:
- `webflow-integration-guide.md` - How to import to Webflow
- `seo-checklist.md` - SEO validation checklist
- `accessibility-report.md` - Accessibility compliance notes

#### Step 4.2: Local Testing

```powershell
# Serve locally (if you have a local server)
npx serve implementation/

# Or open HTML files directly in browser
start implementation/html/index.html
```

**Validation Checklist**:
- [ ] All pages render correctly
- [ ] Animations work as expected
- [ ] Responsive design works (mobile, tablet, desktop)
- [ ] No console errors
- [ ] Links and navigation work
- [ ] Forms function properly

---

### Phase 5: Quality Assurance & Orchestration

#### Step 5.1: Invoke ai-agent-orchestrator Skill

**Prompt to AI Agent**:
```
Use the ai-agent-orchestrator skill to validate the complete template:
- Review design fidelity against original references
- Validate animation quality and performance
- Check Webflow code quality (Client-First compliance)
- Verify SEO implementation
- Test accessibility (WCAG 2.1 AA)
- Assess Core Web Vitals readiness

Generate a comprehensive quality report.
```

**What the Skill Does**:
1. Validates design fidelity (colors, typography, spacing)
2. Tests animation performance (60fps, no jank)
3. Checks Client-First v2 compliance
4. Validates SEO (meta tags, structured data, sitemap)
5. Tests accessibility (WCAG 2.1 AA)
6. Measures Core Web Vitals (LCP, FID, CLS)
7. Generates quality report with recommendations

**Expected Output**:
- `quality-assurance-report.md` - Comprehensive QA report
- `issues-found.md` - List of issues to fix
- `optimization-recommendations.md` - Performance improvements

#### Step 5.2: Address Issues

Review the QA report and fix any issues:

```powershell
# Review issues
cat quality-assurance-report.md
cat issues-found.md

# Make necessary fixes in implementation/
# Re-test after fixes
```

---

### Phase 6: Webflow Deployment

#### Step 6.1: Prepare for Webflow

1. **Review Webflow Integration Guide**
   ```powershell
   cat implementation/webflow-integration-guide.md
   ```

2. **Gather Assets**
   - Collect all images from `implementation/assets/images/`
   - Prepare fonts from `implementation/assets/fonts/`
   - Export icons from `implementation/assets/icons/`

3. **Prepare Custom Code**
   - Copy GSAP CDN links
   - Prepare animation scripts
   - Prepare custom JavaScript

#### Step 6.2: Import to Webflow

1. **Create Webflow Project**
   - Log in to Webflow
   - Create new project
   - Set up Client-First style guide page

2. **Build Structure**
   - Recreate HTML structure in Webflow Designer
   - Apply Client-First classes
   - Upload assets to Webflow Assets panel

3. **Add Custom Code**
   - **Project Settings > Custom Code > Head**:
     - Add GSAP CDN links
     - Add fonts
     - Add critical CSS
   
   - **Project Settings > Custom Code > Footer**:
     - Add GSAP animations
     - Add custom JavaScript

4. **Configure SEO**
   - Set page titles and descriptions
   - Upload OG images (1200x630px)
   - Add structured data scripts
   - Configure canonical URLs

5. **Test in Webflow**
   - Preview in Webflow Designer
   - Test on staging subdomain
   - Validate all functionality

#### Step 6.3: Deploy

1. **Pre-Deployment Checklist**
   ```powershell
   cat docs/deployment.md
   ```

2. **Publish**
   - Connect custom domain
   - Configure SSL
   - Publish to production

3. **Post-Deployment**
   - Set up Google Analytics
   - Configure Google Search Console
   - Monitor Core Web Vitals
   - Test live site

---

## Workflow Variations

### Quick Iteration Workflow

For minor updates or iterations:

```
1. Update design references
2. Re-run visual-design-analyzer (only affected specs)
3. Update animations if needed
4. Update implementation
5. Quick QA check
6. Deploy update
```

### Component-Only Workflow

For creating individual components:

```
1. Add component design reference
2. Extract component specs (visual-design-analyzer)
3. Create component animations (gsap-master-animator)
4. Build component (webflow-clientfirst-master)
5. Test in isolation
6. Add to component library
```

### Animation-First Workflow

When animations are the primary focus:

```
1. Define animation requirements
2. Create animations (gsap-master-animator)
3. Build minimal HTML/CSS structure
4. Integrate and test
5. Refine animations
6. Complete implementation
```

## Best Practices

### Design Phase
- Use high-quality reference images
- Include multiple breakpoints
- Document design decisions
- Keep references organized

### Animation Phase
- Start with simple animations
- Test performance early
- Consider mobile experience
- Document data attributes

### Implementation Phase
- Follow Client-First v2 strictly
- Use semantic HTML
- Optimize images before adding
- Test accessibility continuously

### Quality Assurance
- Test on real devices
- Validate with automated tools
- Get user feedback
- Monitor performance metrics

## Troubleshooting

### Common Issues

**Issue**: Design specifications incomplete
- **Solution**: Add more reference images
- **Solution**: Manually document missing specs

**Issue**: Animations causing performance issues
- **Solution**: Simplify animations on mobile
- **Solution**: Use `will-change` sparingly
- **Solution**: Reduce animation complexity

**Issue**: Client-First naming inconsistent
- **Solution**: Review Client-First v2 documentation
- **Solution**: Use find/replace to fix naming
- **Solution**: Create naming reference sheet

**Issue**: Webflow import challenges
- **Solution**: Simplify HTML structure
- **Solution**: Use Webflow-native features where possible
- **Solution**: Consult Webflow documentation

## Next Steps

After completing a template:

1. **Document Learnings**
   - Update template README
   - Note challenges and solutions
   - Document custom approaches

2. **Create Reusable Components**
   - Extract common components
   - Add to `shared/components/`
   - Document usage

3. **Share Knowledge**
   - Update workflow guide with improvements
   - Add examples to documentation
   - Create tutorial videos

---

**Happy Building with Webflow.engine!** 🚀
