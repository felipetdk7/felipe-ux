# Webflow.engine

> Professional web template development environment using 4 specialized AI skills

## Overview

**Webflow.engine** is a complete development environment for creating professional web templates using an orchestrated workflow of 4 specialized skills:

- 🎨 **visual-design-analyzer** - Extract design specifications from references
- ✨ **gsap-master-animator** - Create advanced GSAP animations
- 🏗️ **webflow-clientfirst-master** - Build Client-First v2 Webflow sites
- 🤖 **ai-agent-orchestrator** - Coordinate the entire workflow

## Quick Start

### 1. Generate a New Template

```powershell
# Navigate to Webflow.engine
cd c:\Users\jniet\OneDrive\Dokumenty\labs\Webflow.engine

# Create a new template
.\scripts\new-template.ps1 -TemplateName "my-awesome-template"
```

### 2. Add Design References

```powershell
# Navigate to your template
cd templates\my-awesome-template

# Add design images to design/references/
# (screenshots, mockups, Figma exports, etc.)
```

### 3. Follow the Workflow

See [Workflow Guide](workflow-guide.md) for detailed step-by-step instructions.

## Directory Structure

```
Webflow.engine/
├── templates/              # Independent template projects
│   └── [template-name]/   # Each template is self-contained
├── shared/                 # Shared resources
│   ├── assets/            # Common assets (fonts, icons)
│   ├── components/        # Reusable components
│   └── utilities/         # Helper scripts
├── scripts/               # Automation scripts
│   └── new-template.ps1   # Template generator
├── docs/                  # Documentation
│   ├── README.md          # This file
│   ├── workflow-guide.md  # Development workflow
│   └── skill-usage.md     # Skill integration guide
└── .config/               # Configuration
    └── template-config.json
```

## Template Structure

Each generated template follows this structure:

```
template-name/
├── design/                # Design analysis phase
│   ├── references/        # Design reference images
│   ├── specifications/    # Extracted design specs
│   └── style-guide/       # Generated style guide
├── animations/            # GSAP animations
│   ├── scripts/           # Animation JavaScript
│   └── documentation/     # Animation docs
├── implementation/        # Webflow implementation
│   ├── html/              # HTML structure
│   ├── css/               # Client-First CSS
│   ├── js/                # Custom JavaScript
│   └── assets/            # Template assets
├── docs/                  # Template documentation
│   ├── README.md          # Template overview
│   ├── setup-guide.md     # Setup instructions
│   └── deployment.md      # Deployment guide
└── .template-meta.json    # Template metadata
```

## Development Workflow

### Phase 1: Design Analysis
1. Add design references to `design/references/`
2. Use **visual-design-analyzer** skill
3. Review specifications in `design/specifications/`

### Phase 2: Animation Creation
1. Review design specifications
2. Use **gsap-master-animator** skill
3. Test animations in `animations/scripts/`

### Phase 3: Implementation
1. Use **webflow-clientfirst-master** skill
2. Build HTML/CSS/JS in `implementation/`
3. Integrate animations
4. Optimize for SEO and performance

### Phase 4: Quality Assurance
1. Use **ai-agent-orchestrator** skill to validate
2. Test across browsers
3. Check accessibility (WCAG 2.1 AA)
4. Verify Core Web Vitals

## Skills Integration

### visual-design-analyzer
**Purpose**: Extract design specifications from reference images

**Input**: `design/references/`
**Output**: `design/specifications/`

Extracts:
- Color palette (primary, secondary, accents, neutrals)
- Typography system (fonts, sizes, weights, line-heights)
- Spacing system (margins, padding, gaps)
- Layout architecture (grids, containers, breakpoints)
- Component specifications (buttons, cards, forms, etc.)

### gsap-master-animator
**Purpose**: Create production-ready GSAP animations

**Input**: `design/specifications/`
**Output**: `animations/scripts/`

Creates:
- Hero section animations
- Scroll-triggered effects
- Interactive elements
- Page transitions
- Micro-interactions

### webflow-clientfirst-master
**Purpose**: Build Client-First v2 compliant Webflow sites

**Input**: `design/specifications/` + `animations/scripts/`
**Output**: `implementation/`

Builds:
- Semantic HTML structure
- Client-First CSS with design system
- Integrated GSAP animations
- SEO optimization (meta tags, structured data)
- Accessibility features (WCAG 2.1 AA)
- Performance optimization (Core Web Vitals)

### ai-agent-orchestrator
**Purpose**: Coordinate all skills and ensure quality

**Role**: Orchestrates the entire workflow, validates deliverables, and ensures consistency across all phases.

## Commands

### Create New Template
```powershell
.\scripts\new-template.ps1 -TemplateName "template-name"
```

### Navigate to Template
```powershell
cd templates\template-name
```

## Best Practices

1. **Naming Conventions**
   - Templates: `kebab-case` (e.g., `agency-website`)
   - Files: `kebab-case` with extensions
   - CSS Classes: Client-First v2 (`component_element_modifier`)

2. **Design References**
   - Use high-quality images (1920px+ width)
   - Include multiple views (desktop, tablet, mobile)
   - Add style guides if available

3. **Version Control**
   - Each template is independent
   - Use `.template-meta.json` to track status
   - Document changes in template's README

4. **Quality Standards**
   - Follow Client-First v2 conventions
   - Ensure WCAG 2.1 AA compliance
   - Optimize for Core Web Vitals
   - Test across browsers

## Documentation

- [Workflow Guide](workflow-guide.md) - Step-by-step development process
- [Skill Usage Guide](skill-usage.md) - How to use each skill
- [Template Configuration](../.config/template-config.json) - Default settings

## Examples

See `templates/` directory for example templates (coming soon).

## Support

For issues or questions:
1. Check template's `docs/` directory
2. Review skill documentation in `.gemini/skills/`
3. Consult workflow guide

## License

[Add license information]

---

**Created with Webflow.engine** - Orchestrating AI skills for professional web development
