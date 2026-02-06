# Shared Assets

This directory contains common assets that can be reused across multiple templates.

## Directory Structure

```
shared/
├── assets/        # Common assets (fonts, icons, images)
├── components/    # Reusable UI components
└── utilities/     # Helper scripts and utilities
```

## Usage

### Assets
Add commonly used assets here:
- **Fonts**: Web fonts used across multiple templates
- **Icons**: SVG icon sets
- **Images**: Stock images, backgrounds, patterns

### Components
Store reusable components:
- Navigation bars
- Footer sections
- Card components
- Button systems
- Form elements

### Utilities
Helper scripts and tools:
- CSS utility classes
- JavaScript helpers
- Build scripts
- Optimization tools

## Adding Shared Resources

When you create a component or asset that could be reused:

1. Add it to the appropriate directory
2. Document its usage
3. Reference it in template documentation

## Referencing in Templates

```html
<!-- Example: Using shared component -->
<link rel="stylesheet" href="../../shared/components/navbar.css">
```

```javascript
// Example: Using shared utility
import { debounce } from '../../shared/utilities/helpers.js';
```
