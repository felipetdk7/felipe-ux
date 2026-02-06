<#
.SYNOPSIS
    Generates a new web template structure for Webflow.engine

.DESCRIPTION
    Creates a complete directory structure for a new web template with all necessary
    folders and placeholder files for design, animations, and implementation phases.

.PARAMETER TemplateName
    Name of the template to create (kebab-case recommended)

.EXAMPLE
    .\new-template.ps1 -TemplateName "agency-website"
    Creates a new template called "agency-website" in the templates directory

.EXAMPLE
    .\new-template.ps1 -TemplateName "portfolio-creative"
    Creates a new template called "portfolio-creative"
#>

param(
    [Parameter(Mandatory=$true)]
    [string]$TemplateName
)

# Get the script's directory and navigate to Webflow.engine root
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$EngineRoot = Split-Path -Parent $ScriptDir
$TemplatesDir = Join-Path $EngineRoot "templates"
$TemplatePath = Join-Path $TemplatesDir $TemplateName

# Check if template already exists
if (Test-Path $TemplatePath) {
    Write-Host "❌ Error: Template '$TemplateName' already exists!" -ForegroundColor Red
    Write-Host "   Path: $TemplatePath" -ForegroundColor Yellow
    exit 1
}

Write-Host "🚀 Creating new template: $TemplateName" -ForegroundColor Cyan
Write-Host ""

# Create main template directory
New-Item -Path $TemplatePath -ItemType Directory -Force | Out-Null

# Create directory structure
$Directories = @(
    "design\references",
    "design\specifications",
    "design\style-guide",
    "animations\scripts",
    "animations\documentation",
    "implementation\html",
    "implementation\css",
    "implementation\js",
    "implementation\assets\images",
    "implementation\assets\fonts",
    "implementation\assets\icons",
    "docs"
)

Write-Host "📁 Creating directory structure..." -ForegroundColor Green
foreach ($Dir in $Directories) {
    $FullPath = Join-Path $TemplatePath $Dir
    New-Item -Path $FullPath -ItemType Directory -Force | Out-Null
    Write-Host "   ✓ Created: $Dir" -ForegroundColor Gray
}

Write-Host ""
Write-Host "📄 Creating placeholder files..." -ForegroundColor Green

# Create .template-meta.json
$MetaContent = @{
    name = $TemplateName
    version = "1.0.0"
    created = (Get-Date -Format "yyyy-MM-dd")
    status = "in-development"
    description = "Web template created with Webflow.engine"
    skills = @{
        "visual-design-analyzer" = "pending"
        "gsap-master-animator" = "pending"
        "webflow-clientfirst-master" = "pending"
        "ai-agent-orchestrator" = "pending"
    }
} | ConvertTo-Json -Depth 10

Set-Content -Path (Join-Path $TemplatePath ".template-meta.json") -Value $MetaContent
Write-Host "   ✓ Created: .template-meta.json" -ForegroundColor Gray

# Create design/README.md
$DesignReadme = @"
# Design Phase

## Overview
This directory contains all design-related files for the **$TemplateName** template.

## Directory Structure

### references/
Add your design reference images, mockups, or inspiration here.
- Screenshots
- Figma exports
- Design mockups
- Inspiration images

### specifications/
Output from **visual-design-analyzer** skill:
- Color palette extraction
- Typography system
- Spacing system
- Component specifications
- Layout architecture

### style-guide/
Generated style guide and design tokens:
- Design system documentation
- Component library
- Usage guidelines

## Workflow

1. Add design references to `references/` directory
2. Use **visual-design-analyzer** skill to analyze references
3. Review generated specifications in `specifications/`
4. Proceed to animations phase
"@

Set-Content -Path (Join-Path $TemplatePath "design\README.md") -Value $DesignReadme
Write-Host "   ✓ Created: design/README.md" -ForegroundColor Gray

# Create animations/README.md
$AnimationsReadme = @"
# Animations Phase

## Overview
This directory contains all GSAP animations for the **$TemplateName** template.

## Directory Structure

### scripts/
GSAP animation JavaScript files:
- Hero animations
- Scroll-triggered effects
- Interactive elements
- Page transitions

### documentation/
Animation documentation:
- Animation specifications
- Timeline sequences
- Integration guides
- Performance notes

## Workflow

1. Review design specifications from design phase
2. Use **gsap-master-animator** skill to create animations
3. Test animations in isolation
4. Document animation usage
5. Proceed to implementation phase
"@

Set-Content -Path (Join-Path $TemplatePath "animations\README.md") -Value $AnimationsReadme
Write-Host "   ✓ Created: animations/README.md" -ForegroundColor Gray

# Create implementation/README.md
$ImplementationReadme = @"
# Implementation Phase

## Overview
This directory contains the complete Webflow implementation for **$TemplateName**.

## Directory Structure

### html/
HTML structure with Client-First v2 naming conventions

### css/
Client-First CSS with design system:
- Custom properties (CSS variables)
- Component styles
- Utility classes
- Responsive breakpoints

### js/
Custom JavaScript:
- GSAP animations integration
- Interactive features
- Custom functionality

### assets/
Template-specific assets:
- images/ - Optimized images
- fonts/ - Web fonts
- icons/ - SVG icons

## Workflow

1. Review design specifications and animations
2. Use **webflow-clientfirst-master** skill to build implementation
3. Integrate GSAP animations
4. Add SEO optimization
5. Test accessibility (WCAG 2.1 AA)
6. Optimize performance (Core Web Vitals)
"@

Set-Content -Path (Join-Path $TemplatePath "implementation\README.md") -Value $ImplementationReadme
Write-Host "   ✓ Created: implementation/README.md" -ForegroundColor Gray

# Create main docs/README.md
$MainReadme = @"
# $TemplateName

> Web template created with Webflow.engine

## Overview

[Add template description here]

## Features

- [ ] Feature 1
- [ ] Feature 2
- [ ] Feature 3

## Technology Stack

- **Design System**: Client-First v2
- **Animations**: GSAP 3.12+
- **Framework**: Webflow
- **SEO**: Structured data, meta tags, sitemap
- **Accessibility**: WCAG 2.1 AA compliant

## Development Workflow

### Phase 1: Design Analysis
1. Add design references to `design/references/`
2. Run visual-design-analyzer skill
3. Review specifications in `design/specifications/`

### Phase 2: Animation Creation
1. Review design specifications
2. Run gsap-master-animator skill
3. Test animations in `animations/scripts/`

### Phase 3: Implementation
1. Run webflow-clientfirst-master skill
2. Build HTML/CSS/JS in `implementation/`
3. Integrate animations
4. Optimize for SEO and performance

### Phase 4: Quality Assurance
1. Test across browsers
2. Validate accessibility
3. Check Core Web Vitals
4. Review documentation

## Project Status

- **Created**: $(Get-Date -Format "yyyy-MM-dd")
- **Status**: In Development
- **Version**: 1.0.0

## Skills Used

- ✅ visual-design-analyzer
- ✅ gsap-master-animator
- ✅ webflow-clientfirst-master
- ✅ ai-agent-orchestrator

## Documentation

- [Setup Guide](setup-guide.md)
- [Deployment Guide](deployment.md)

## License

[Add license information]
"@

Set-Content -Path (Join-Path $TemplatePath "docs\README.md") -Value $MainReadme
Write-Host "   ✓ Created: docs/README.md" -ForegroundColor Gray

# Create docs/setup-guide.md
$SetupGuide = @"
# Setup Guide - $TemplateName

## Prerequisites

- Node.js 18+ (for development tools)
- Modern web browser
- Code editor (VS Code recommended)
- Webflow account (for deployment)

## Installation

1. **Clone or navigate to template**
   ``````bash
   cd templates/$TemplateName
   ``````

2. **Review design references**
   - Check `design/references/` for design mockups
   - Review `design/specifications/` for extracted specs

3. **Test animations**
   - Open `animations/scripts/` files
   - Test in browser console or local server

4. **Review implementation**
   - Check `implementation/html/` for structure
   - Review `implementation/css/` for styles
   - Test `implementation/js/` for functionality

## Development Server

``````bash
# If using a local server
npx serve implementation/
``````

## Configuration

[Add any configuration steps here]

## Next Steps

1. Customize design specifications
2. Adjust animations as needed
3. Modify implementation
4. Test thoroughly
5. Deploy to Webflow

## Troubleshooting

### Common Issues

**Issue**: Animations not working
- **Solution**: Check GSAP CDN links in HTML
- **Solution**: Verify data attributes match animation code

**Issue**: Styles not applying
- **Solution**: Check CSS file paths
- **Solution**: Verify Client-First class names

## Support

[Add support information]
"@

Set-Content -Path (Join-Path $TemplatePath "docs\setup-guide.md") -Value $SetupGuide
Write-Host "   ✓ Created: docs/setup-guide.md" -ForegroundColor Gray

# Create docs/deployment.md
$DeploymentGuide = @"
# Deployment Guide - $TemplateName

## Pre-Deployment Checklist

### Design & Content
- [ ] All design specifications finalized
- [ ] All content reviewed and approved
- [ ] Images optimized (WebP format when possible)
- [ ] Fonts loaded and tested

### Code Quality
- [ ] HTML validated (W3C validator)
- [ ] CSS validated and minified
- [ ] JavaScript tested and error-free
- [ ] Client-First naming conventions followed

### Performance
- [ ] Images lazy-loaded (except hero)
- [ ] Fonts use display=swap
- [ ] Critical CSS inlined
- [ ] JavaScript deferred/async
- [ ] Core Web Vitals tested (LCP < 2.5s, FID < 100ms, CLS < 0.1)

### SEO
- [ ] Meta tags on all pages (title, description)
- [ ] Open Graph tags configured
- [ ] Twitter Card tags configured
- [ ] Structured data (Schema.org) added
- [ ] Canonical URLs set
- [ ] XML sitemap generated
- [ ] robots.txt configured
- [ ] Alt text on all images

### Accessibility
- [ ] WCAG 2.1 AA compliance tested
- [ ] Keyboard navigation working
- [ ] Focus indicators visible
- [ ] ARIA labels added where needed
- [ ] Color contrast ratios met (4.5:1)
- [ ] Skip to main content link added

### Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

## Webflow Deployment

### 1. Import to Webflow

1. Create new Webflow project
2. Copy HTML structure to Webflow Designer
3. Apply Client-First classes
4. Upload assets to Webflow Assets panel

### 2. Add Custom Code

**Project Settings > Custom Code > Head:**
``````html
<!-- Add GSAP CDN links -->
<!-- Add fonts -->
<!-- Add critical CSS -->
``````

**Project Settings > Custom Code > Footer:**
``````html
<!-- Add GSAP animations from animations/scripts/ -->
<!-- Add custom JavaScript from implementation/js/ -->
``````

### 3. Configure SEO

- Set page titles and descriptions
- Upload OG images (1200x630px)
- Add structured data scripts
- Configure 301 redirects (if needed)

### 4. Performance Optimization

- Enable Webflow CDN
- Configure image optimization
- Set up lazy loading
- Minify CSS/JS

### 5. Publish

1. Connect custom domain
2. Configure SSL
3. Test on staging subdomain
4. Publish to production

## Post-Deployment

### Monitoring
- [ ] Set up Google Analytics
- [ ] Configure Google Search Console
- [ ] Monitor Core Web Vitals
- [ ] Track user behavior

### Maintenance
- [ ] Regular content updates
- [ ] Monitor performance metrics
- [ ] Update dependencies
- [ ] Backup regularly

## Rollback Plan

If issues occur:
1. Revert to previous Webflow version
2. Check error logs
3. Test in staging environment
4. Fix issues before re-deploying

## Support

[Add support contact information]
"@

Set-Content -Path (Join-Path $TemplatePath "docs\deployment.md") -Value $DeploymentGuide
Write-Host "   ✓ Created: docs/deployment.md" -ForegroundColor Gray

# Create .gitkeep files for empty directories
$EmptyDirs = @(
    "design\references",
    "design\specifications",
    "design\style-guide",
    "animations\scripts",
    "animations\documentation",
    "implementation\html",
    "implementation\css",
    "implementation\js",
    "implementation\assets\images",
    "implementation\assets\fonts",
    "implementation\assets\icons"
)

foreach ($Dir in $EmptyDirs) {
    $GitkeepPath = Join-Path $TemplatePath "$Dir\.gitkeep"
    New-Item -Path $GitkeepPath -ItemType File -Force | Out-Null
}

Write-Host ""
Write-Host "✅ Template '$TemplateName' created successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Location: $TemplatePath" -ForegroundColor Cyan
Write-Host ""
Write-Host "🎯 Next Steps:" -ForegroundColor Yellow
Write-Host "   1. Navigate to template: cd templates\$TemplateName" -ForegroundColor White
Write-Host "   2. Add design references to design/references/" -ForegroundColor White
Write-Host "   3. Use visual-design-analyzer skill to extract design specs" -ForegroundColor White
Write-Host "   4. Use gsap-master-animator skill to create animations" -ForegroundColor White
Write-Host "   5. Use webflow-clientfirst-master skill to build implementation" -ForegroundColor White
Write-Host ""
Write-Host "📚 Documentation: docs/README.md" -ForegroundColor Cyan
Write-Host ""
