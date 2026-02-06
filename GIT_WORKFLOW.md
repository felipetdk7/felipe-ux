# Webflow.engine - Version Control Guide

## 🎯 Git Workflow Strategy

This project uses **Git** for version control with a simplified branching strategy optimized for template development.

---

## 📦 Initial Setup

### 1. Initialize Git Repository

```bash
cd c:/Users/jniet/OneDrive/Dokumenty/labs/Webflow.engine
git init
git add .
git commit -m "feat: initial commit - felipe-ux template v1.0.0"
```

### 2. Connect to Remote (GitHub/GitLab)

```bash
# GitHub
git remote add origin https://github.com/YOUR_USERNAME/webflow-engine.git
git branch -M main
git push -u origin main

# OR GitLab
git remote add origin https://gitlab.com/YOUR_USERNAME/webflow-engine.git
git branch -M main
git push -u origin main
```

---

## 🌿 Branching Strategy

### Main Branches

```
main (production-ready templates)
  └── dev (active development)
       ├── feature/new-template-name
       ├── feature/felipe-ux-blog
       └── fix/responsive-issue
```

### Branch Naming Convention

| Type | Format | Example |
|------|--------|---------|
| New Template | `feature/template-{name}` | `feature/template-agency-dark` |
| Template Update | `feature/{template}-{feature}` | `feature/felipe-ux-blog` |
| Bug Fix | `fix/{template}-{issue}` | `fix/felipe-ux-mobile-nav` |
| Hotfix | `hotfix/{issue}` | `hotfix/broken-animation` |
| Experiment | `experiment/{name}` | `experiment/3d-hero` |

### Creating a New Branch

```bash
# Start new template
git checkout -b feature/template-agency-dark

# Add feature to existing template
git checkout -b feature/felipe-ux-testimonials

# Fix a bug
git checkout -b fix/felipe-ux-translation-error
```

---

## 📝 Commit Message Convention

We use **Conventional Commits** for clear, semantic history.

### Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Types

| Type | Description | Example |
|------|-------------|---------|
| `feat` | New feature | `feat(felipe-ux): add blog page` |
| `fix` | Bug fix | `fix(felipe-ux): correct mobile nav overflow` |
| `style` | CSS/design changes | `style(felipe-ux): update color palette` |
| `refactor` | Code restructuring | `refactor(animations): optimize GSAP timeline` |
| `docs` | Documentation | `docs(felipe-ux): update README with new sections` |
| `perf` | Performance improvement | `perf(felipe-ux): lazy load images` |
| `test` | Testing | `test(felipe-ux): add responsive tests` |
| `chore` | Maintenance | `chore: update dependencies` |
| `i18n` | Translations | `i18n(felipe-ux): add French translations` |

### Scope

- Template name: `felipe-ux`, `agency-dark`, etc.
- Feature area: `animations`, `i18n`, `seo`, etc.
- Global: `core`, `config`, `build`

### Examples

```bash
# Good commits
git commit -m "feat(felipe-ux): add contact form validation"
git commit -m "fix(felipe-ux): resolve hero text overflow on mobile"
git commit -m "style(felipe-ux): update CTA button hover state"
git commit -m "i18n(felipe-ux): add Portuguese translations"
git commit -m "docs(felipe-ux): document animation system"

# Multi-line commit with body
git commit -m "feat(felipe-ux): implement blog section

- Created blog listing page
- Added blog post template
- Integrated with i18n system
- Added responsive grid layout"
```

---

## 🔄 Daily Workflow

### Starting Work

```bash
# 1. Switch to dev branch
git checkout dev

# 2. Pull latest changes
git pull origin dev

# 3. Create feature branch
git checkout -b feature/felipe-ux-services

# 4. Start coding...
```

### During Work

```bash
# Check status frequently
git status

# Stage changes
git add .

# Or stage specific files
git add templates/felipe-ux/implementation/services.html
git add templates/felipe-ux/implementation/css/components.css

# Commit with semantic message
git commit -m "feat(felipe-ux): add services page with pricing grid"

# Push to remote (backup)
git push origin feature/felipe-ux-services
```

### Finishing Work

```bash
# 1. Ensure all changes are committed
git status

# 2. Switch to dev
git checkout dev

# 3. Merge your feature
git merge feature/felipe-ux-services

# 4. Push to remote
git push origin dev

# 5. Delete feature branch (optional)
git branch -d feature/felipe-ux-services
```

---

## 🏷️ Versioning & Releases

### Semantic Versioning

We use **SemVer** for template versions: `MAJOR.MINOR.PATCH`

- **MAJOR**: Breaking changes (complete redesign)
- **MINOR**: New features (new pages, sections)
- **PATCH**: Bug fixes, small improvements

### Creating a Release

```bash
# 1. Merge dev into main
git checkout main
git merge dev

# 2. Tag the release
git tag -a v1.0.0 -m "Release: felipe-ux v1.0.0 - Initial production release"

# 3. Push with tags
git push origin main --tags

# 4. Update template README
# Update version number in felipe-ux/README.md
```

### Version History Example

```
v1.0.0 - Initial release (4 pages, i18n, animations)
v1.1.0 - Added blog section
v1.1.1 - Fixed mobile navigation bug
v1.2.0 - Added services page and pricing table
v2.0.0 - Complete redesign with new color palette
```

---

## 🔍 Useful Git Commands

### Viewing History

```bash
# View commit log
git log --oneline --graph --all

# View changes in a file
git log -p templates/felipe-ux/implementation/index.html

# View commits by author
git log --author="Your Name"

# View commits for specific template
git log --oneline -- templates/felipe-ux/
```

### Undoing Changes

```bash
# Discard changes in working directory
git checkout -- templates/felipe-ux/implementation/index.html

# Unstage file
git reset HEAD templates/felipe-ux/implementation/index.html

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes) ⚠️ DANGEROUS
git reset --hard HEAD~1
```

### Comparing Changes

```bash
# See what changed
git diff

# Compare branches
git diff main dev

# Compare specific file
git diff main dev -- templates/felipe-ux/README.md
```

---

## 🚨 Emergency Procedures

### Accidentally Committed to Wrong Branch

```bash
# 1. Copy commit hash
git log --oneline

# 2. Switch to correct branch
git checkout correct-branch

# 3. Cherry-pick the commit
git cherry-pick <commit-hash>

# 4. Go back and remove from wrong branch
git checkout wrong-branch
git reset --hard HEAD~1
```

### Merge Conflict Resolution

```bash
# 1. Attempt merge
git merge feature/felipe-ux-new-page

# 2. If conflict occurs, Git will tell you which files
# Open conflicted files and look for:
# <<<<<<< HEAD
# Your changes
# =======
# Their changes
# >>>>>>> feature/felipe-ux-new-page

# 3. Manually resolve conflicts

# 4. Stage resolved files
git add .

# 5. Complete merge
git commit -m "merge: resolve conflicts in felipe-ux navigation"
```

### Recover Deleted File

```bash
# Find when it was deleted
git log --all --full-history -- path/to/file.html

# Restore from specific commit
git checkout <commit-hash> -- path/to/file.html
```

---

## 📊 Template-Specific Workflow

### Creating a New Template

```bash
# 1. Create feature branch
git checkout -b feature/template-agency-dark

# 2. Create template structure
mkdir -p templates/agency-dark/{implementation,animations,assets}

# 3. Initial commit
git add templates/agency-dark/
git commit -m "feat(agency-dark): initialize template structure"

# 4. Develop template...
# (Multiple commits as you build)

# 5. When complete, merge to dev
git checkout dev
git merge feature/template-agency-dark

# 6. Tag template version
git tag -a agency-dark-v1.0.0 -m "agency-dark: initial release"
```

### Updating Existing Template

```bash
# 1. Create feature branch
git checkout -b feature/felipe-ux-testimonials

# 2. Make changes
# Edit files...

# 3. Commit incrementally
git add templates/felipe-ux/implementation/testimonials.html
git commit -m "feat(felipe-ux): add testimonials section HTML structure"

git add templates/felipe-ux/implementation/css/components.css
git commit -m "style(felipe-ux): add testimonials grid styles"

git add templates/felipe-ux/animations/scripts/animations.js
git commit -m "feat(felipe-ux): add testimonials carousel animation"

# 4. Update README
git add templates/felipe-ux/README.md
git commit -m "docs(felipe-ux): document testimonials section"

# 5. Merge and tag
git checkout dev
git merge feature/felipe-ux-testimonials
git tag -a felipe-ux-v1.1.0 -m "felipe-ux: add testimonials section"
```

---

## 🔗 Integration with AI Workflow

### When Working with Me

1. **I'll suggest commits**: After making changes, I'll recommend semantic commit messages
2. **Checkpoint commits**: After major milestones, I'll remind you to commit
3. **Branch suggestions**: I'll recommend when to create new branches

### Example Interaction

```
You: "Add a blog section to felipe-ux"

Me: [Creates files...]

Me: "✅ Blog section complete! Recommended commit:
     git add templates/felipe-ux/
     git commit -m 'feat(felipe-ux): add blog listing and post template'
     
     This adds:
     - blog.html (listing page)
     - blog-post.html (single post template)
     - Updated navigation
     - i18n translations"
```

---

## 📦 Backup Strategy

### Remote Repositories

```bash
# Add multiple remotes for redundancy
git remote add github https://github.com/YOU/webflow-engine.git
git remote add gitlab https://gitlab.com/YOU/webflow-engine.git

# Push to both
git push github main
git push gitlab main
```

### OneDrive Integration

Since your project is in OneDrive:
- ✅ **Automatic cloud backup** of all files
- ✅ **Version history** via OneDrive (30 days)
- ✅ **Git history** for code-specific versioning

**Best Practice**: Use Git for code versioning, OneDrive as backup safety net.

---

## 🎓 Quick Reference

### Daily Commands

```bash
git status                    # Check what's changed
git add .                     # Stage all changes
git commit -m "message"       # Commit with message
git push                      # Push to remote
git pull                      # Pull latest changes
```

### Branch Management

```bash
git branch                    # List branches
git checkout -b new-branch    # Create and switch
git checkout branch-name      # Switch branch
git merge branch-name         # Merge branch
git branch -d branch-name     # Delete branch
```

### Viewing History

```bash
git log --oneline            # Compact log
git log --graph --all        # Visual branch history
git diff                     # See changes
```

---

## 📚 Resources

- [Git Documentation](https://git-scm.com/doc)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [GitHub Guides](https://guides.github.com/)

---

**Last Updated**: February 6, 2026  
**Maintained by**: AI Assistant + User  
**Status**: ✅ Active
