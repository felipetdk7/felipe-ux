# Deployment Guide - felipe-ux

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
```html
<!-- Add GSAP CDN links -->
<!-- Add fonts -->
<!-- Add critical CSS -->
```

**Project Settings > Custom Code > Footer:**
```html
<!-- Add GSAP animations from animations/scripts/ -->
<!-- Add custom JavaScript from implementation/js/ -->
```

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
