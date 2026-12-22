---
name: canopy-banner
description: Best practices for the Canopy Banner Message component. Trigger when adding persistent, prominent messages that affect a whole page or task in an Angular project using Canopy.
license: MIT
metadata:
  source: https://github.com/Legal-and-General/canopy/tree/master/projects/canopy/src/lib/banner/docs/guide.mdx
---

# Canopy Banner Message — Best Practices

This skill provides usage guidance, dos and don'ts, and input reference for the Canopy `lg-banner` component (`LgBannerComponent`) from `@legal-and-general/canopy`.

Apply this skill whenever you use `LgBannerComponent` or `lg-banner`.

---

## Import

```ts
import { LgBannerComponent } from '@legal-and-general/canopy';
```

---

## Basic Usage

Place the full-width banner at the top of the page, below the header navigation and above the breadcrumbs and hero.

```html
<lg-banner status="generic" [icon]="'calendar'">
  Your appointment is confirmed.
</lg-banner>
```

---

## Optional Link Below Content

An optional link can appear below the main content to provide a call to action or further information. Project an anchor after the main content. The link only appears when your host component's `showLink` condition is true; `showLink` and `linkText` are not banner inputs.

```html
<lg-banner status="generic">
  <p>
    This is a banner message. Here is some <a href="#">link text</a> or a
    <button lg-button priority="link">button link</button>.
  </p>
  <a *ngIf="showLink" href="#">{{ linkText }}</a>
</lg-banner>
```

The link appears below the main content when rendered. `showLink` and `linkText` belong to the host component; they are not inputs to `lg-banner`. Use `@if` (Angular 17+) or `*ngIf` to conditionally show it.

---

## Statuses

| Status | When to use | Default icon |
| -------- | ------------- | -------------- |
| `generic` | Neutral update. | Globe |
| `info` | Non-critical system information. | Information |
| `success` | Confirms a successful outcome. | Fixed checkmark |
| `warning` | Potential issue or state requiring attention. | Fixed warning |
| `error` | Critical failure or state preventing progress. | Fixed error |

---

## Inputs

| Input | Type | Default | Description |
| ----- | ---- | ------- | ----------- |
| `status` | `string` | `generic` | Applies colour treatment and ARIA role. Supported values: `generic`, `info`, `success`, `warning`, `error`. |
| `showIcon` | `boolean` | `true` | Displays the status icon selected automatically by status. |
| `icon` | `IconName` | `globe` (`generic`) / `information-filled` (`info`) | Optional custom icon for `generic` and `info`. `success`, `warning`, and `error` always use fixed icons. |

---

## ARIA Role

The status determines the ARIA role. Keep the status icon visible so colour is not the only signal conveying meaning.

---

## Custom Icon (generic and info only)

Override the default icon only for `generic` or `info` status:

```html
<lg-banner status="generic" [icon]="'calendar'">
  Your appointment is confirmed.
</lg-banner>
```

---

---

## Dos and Don'ts

### Do

1. **Do** place the banner at the top of the page, above the breadcrumbs and hero.
2. **Do** keep the message concise, ideally one direct sentence.
3. **Do** choose the semantic variant that matches the message.
4. **Do** provide an optional link when users need to act or find more information.
5. **Do** remove the banner when its underlying condition is resolved or the user has acknowledged the information.

### Don't

1. **Don't** stack banners; prioritise the most critical message or combine messages into one notification.
2. **Don't** use banners for real-time inline form validation; use field-level messages.
3. **Don't** use banners for promotions or marketing offers; use the promo-card or promotions pattern.
4. **Don't** rely on colour alone to convey status; keep the status icon visible.
5. **Don't** use a banner for a critical blocking interaction that requires a modal.

---

## Design Constraints

- Banners are full-width and persistent until the underlying condition is resolved or the user acknowledges the information. They have no default close button.
- Place them in this order: header navigation, banner, breadcrumbs, hero.
