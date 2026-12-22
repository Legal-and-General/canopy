---
name: canopy-breadcrumb
description: Best practices for the Canopy Breadcrumb component. Trigger when adding site hierarchy navigation, breadcrumb trails, or location-based navigation to an Angular project using Canopy.
license: MIT
metadata:
  source: https://github.com/Legal-and-General/canopy/tree/master/projects/canopy/src/lib/breadcrumb/docs/guide.mdx
---

# Canopy Breadcrumb — Best Practices

This skill provides usage guidance, dos and don'ts, and input reference for the Canopy `lg-breadcrumb` component from `@legal-and-general/canopy`.

Apply this skill whenever you use `LgBreadcrumbComponent` or `lg-breadcrumb`.

---

## Import

```ts
import {
  LgBreadcrumbComponent,
  LgBreadcrumbItemComponent,
  LgBreadcrumbItemEllipsisComponent,
} from '@legal-and-general/canopy';
```

---

## Variants

### `page` (default)

Use the default `page` variant for a full-width breadcrumb at the top of a page.

```html
<lg-breadcrumb variant="page">
  <lg-breadcrumb-item>
    <a href="#">
      <lg-icon [name]="'home-outline'"></lg-icon>
      Home
    </a>
  </lg-breadcrumb-item>
  <lg-breadcrumb-item>
    <a href="#">Products</a>
  </lg-breadcrumb-item>
  <lg-breadcrumb-item>
    <span aria-current="page">Pension</span>
  </lg-breadcrumb-item>
</lg-breadcrumb>
```

### `embedded`

Use `embedded` when the breadcrumb sits inside another component, such as a form-journey content area. In this context, show a single back link labelled “Back”.

```html
<lg-breadcrumb variant="embedded">
  <lg-breadcrumb-item>
    <a href="#">Back</a>
  </lg-breadcrumb-item>
</lg-breadcrumb>
```

---

## Collapsing Long Trails

When there are more than 3 levels, insert `lg-breadcrumb-item-ellipsis` manually between items:

```html
<lg-breadcrumb>
  <lg-breadcrumb-item><a href="#">Home</a></lg-breadcrumb-item>
  <lg-breadcrumb-item-ellipsis></lg-breadcrumb-item-ellipsis>
  <lg-breadcrumb-item><a href="#">Category</a></lg-breadcrumb-item>
  <lg-breadcrumb-item>Current page</lg-breadcrumb-item>
</lg-breadcrumb>
```

> This must be added manually — it is not added automatically. Use it sparingly.

---

## Inputs

### `LgBreadcrumbComponent`

| Input | Type | Default | Required | Description |
| ----- | ---- | ------- | -------- | ----------- |
| `variant` | `string` | `page` | No | Layout variant: `page` or `embedded`. |

---

## Dos and Don'ts

### Do

1. **Do** make the first breadcrumb a link to the homepage.
2. **Do** reflect the user's position in the site's hierarchical structure.
3. **Do** include the current page label in the breadcrumb trail.
4. **Do** make breadcrumb labels closely match the H1 of their destination pages.
5. **Do** mark the current page with `aria-current="page"` for assistive technologies.

### Don't

1. **Don't** reflect the user's session history — breadcrumbs are location-based, not history-based.
2. **Don't** make the current page's breadcrumb a link.
3. **Don't** use on websites with a shallow or flat structure.
4. **Don't** duplicate main menu or secondary navigation options.
5. **Don't** let breadcrumb links wrap onto multiple lines; keep the trail on one line.

---

## Design Constraints

- On mobile, the full trail is hidden and only the immediate parent level is shown.
- For long desktop trails, manually insert `lg-breadcrumb-item-ellipsis` between the top level and the remaining levels. This is not automatic and should be rare.
- The current page must be text, not a clickable link.

