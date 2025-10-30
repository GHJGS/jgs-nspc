# 🛠️ Maintenance Guide

## Quick Maintenance Commands

All maintenance tasks can be run with a single command:

```bash
npm run maintain
```

This will:
1. Fix npm vulnerabilities (non-breaking fixes only)
2. Update browserslist database to latest

---

## Individual Tasks

### 1. Fix npm Vulnerabilities
```bash
npm audit fix
```

**Note:** This only applies non-breaking fixes. Run `npm audit fix --force` only if you understand the potential breaking changes.

**Current Status:** 8 vulnerabilities (3 low, 5 moderate)

### 2. Update Browserslist Database
```bash
npm exec update-browserslist-db@latest
```

**Why:** Keeps browser support data up-to-date for better build accuracy.

**Current Status:** Database is 12 months old (warning appears during build)

### 3. PostCSS Plugin Warning

**Warning Message:**
```
A PostCSS plugin did not pass the `from` option to `postcss.parse`. 
This may cause imported assets to be incorrectly transformed.
```

**Explanation:**
- This is a known warning from Tailwind CSS or its plugins
- It's non-critical and doesn't affect functionality
- Typically resolved by updating `tailwindcss` and related plugins
- Current version: `tailwindcss@^3.4.17`

**If you want to address it:**
- Update Tailwind CSS to latest v3.x version: `npm install tailwindcss@latest`
- Or consider upgrading to Tailwind v4 (requires more migration work)

---

## Automated Maintenance Script

The `package.json` includes a `maintain` script that handles items 1 & 2:

```bash
npm run maintain
```

Equivalent to:
```bash
npm audit fix && npm exec update-browserslist-db@latest
```

---

## ⚠️ Important Notes

1. **Non-Breaking First:** Always run `npm audit fix` before considering breaking changes
2. **Test After Updates:** Run your build and test suite after any dependency updates
3. **Version Control:** Commit before running maintenance commands, so you can revert if needed
4. **PostCSS Warning:** This is cosmetic and doesn't affect the site's functionality

