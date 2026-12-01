---
name: canopy-v46-migration
description: Apply the Canopy v45→v46 breaking changes to an Angular project. Trigger when the user asks to migrate to Canopy v46, upgrade @legal-and-general/canopy from v45, or fix errors after upgrading to v46.
license: MIT
metadata:
  version: '46.0.0'
  source: https://github.com/Legal-and-General/canopy/releases/tag/v46.0.0
---

# Canopy v45 → v46 Migration

When asked to apply this migration, work through each section below in order.
After completing all sections, follow the **Verification** steps at the end.

---

## 1. Side-nav structure: wrap navigation and page content in matching components

**What changed:** Side-nav content must now be wrapped in `<lg-side-nav-bar>`
and `<lg-side-nav-content>`. If the existing navigation and page content are
already direct children of `<lg-side-nav>` inside the matching components, no
change is needed.

**Search for** (in `*.html` and inline templates in `*.ts` files):
```
lg-side-nav
```

Inspect each `<lg-side-nav>` and identify the navigation and page content
children.

**Replace with:**

- Wrap the navigation content in `<lg-side-nav-bar>`.
- Wrap the page content in `<lg-side-nav-content>`.
- Keep both matching components as direct children of `<lg-side-nav>`.
- Leave markup unchanged if it already follows this structure.

**Before:**
```html
<lg-side-nav>
  <app-side-nav-links />
  <app-page-content />
</lg-side-nav>
```

**After:**
```html
<lg-side-nav>
  <lg-side-nav-bar>
    <app-side-nav-links />
  </lg-side-nav-bar>
  <lg-side-nav-content>
    <app-page-content />
  </lg-side-nav-content>
</lg-side-nav>
```

> **Automated?** No — inspect each side-nav and add the wrappers where they are
> missing. Existing matching markup needs no change.

---

## 2. Side-nav item content styling: restore required application styles

**What changed:** The `.lg-side-nav-bar-item-content` host class remains, but
Canopy no longer applies its former padding and typography rules. Applications
that rely on those defaults must add or update app-level styles.

**Search for** (in `*.scss`, `*.css`, and other stylesheet entry points):
```
.lg-side-nav-bar-item-content
```

Inspect matching styles and side-nav item content to determine whether the
application relies on the former default padding or typography.

**Replace with:**

- If the application relies on the former defaults, add or update app-level
  styles for `.lg-side-nav-bar-item-content` with the required declarations.
- If it does not rely on those defaults, no style change is needed.

**Before:**
```scss
/* No application-level override; Canopy previously supplied the defaults. */
```

**After (when those defaults are required):**
```scss
.lg-side-nav-bar-item-content {
  padding-top: var(--space-2);
  font-size: var(--font-size-0-8);
  line-height: var(--text-base-line-height);
}
```

> **Automated?** No — check whether your application depends on the removed
> defaults and add the required app-level styles only where needed.

---

## Verification

1. Read the consumer project's `package.json` `scripts` field to identify the
   build and test commands. Common script names include `build`, `compile`,
   `type-check`, `test`, and `test:ci` — use whichever are present.
2. Ask the user to run their build command and confirm there are no TypeScript
   or compilation errors related to the side-nav changes above.
3. Ask the user to run their test command and confirm the test suite passes.
4. If errors remain after applying all changes, re-read the relevant sections
   and check that every side-nav in templates and inline templates has the
   required wrappers, and that any required item-content styles are present.
