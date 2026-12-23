---
name: canopy-tabs
description: Best practices for the Canopy Tabs component. Trigger when switching between content sections, tabbed navigation, route-based tabs, or single-page tab interfaces in an Angular project using Canopy.
license: MIT
metadata:
  source: https://github.com/Legal-and-General/canopy/tree/master/projects/canopy/src/lib/tabs/docs/guide.mdx
---

# Canopy Tabs — Best Practices

This skill provides usage guidance and input reference for the Canopy tabs components from `@legal-and-general/canopy`.

Apply this skill whenever you use `LgTabsComponent`, `LgTabItemComponent`, `LgTabNavBarComponent`, or `LgTabNavBarLinkDirective`.

---

## Import

```ts
import {
  LgTabsComponent,
  LgTabItemComponent,
  LgTabItemHeadingComponent,
  LgTabItemContentComponent,
} from '@legal-and-general/canopy';
```

For tabbed navigation (router-based):

```ts
import {
  LgTabNavBarComponent,
  LgTabNavBarLinkDirective,
  LgTabNavContentComponent,
} from '@legal-and-general/canopy';
```

---

## Tabbed Content

Use when displaying related content, one section at a time.

```html
<lg-tabs label="Account sections" (tabEvent)="onTabChange($event)">
  <lg-tab-item>
    <lg-tab-item-heading>Overview</lg-tab-item-heading>
    <lg-tab-item-content>
      <div class="lg-tabs__content-section">
        <p>Overview content here.</p>
      </div>
    </lg-tab-item-content>
  </lg-tab-item>
  <lg-tab-item>
    <lg-tab-item-heading>Details</lg-tab-item-heading>
    <lg-tab-item-content>
      <div class="lg-tabs__content-section">
        <p>Details content here.</p>
      </div>
    </lg-tab-item-content>
  </lg-tab-item>
</lg-tabs>
```

### Overflow behaviour

- On mobile, up to three tabs are shown at a time; on tablet, up to five.
- When there are more tabs than fit in the window, the left and right controls select the previous or next tab, and the window follows the selected tab. The controls stay in the DOM but are disabled (`aria-disabled`) at the first and last tab.
- On desktop, all tabs are shown. If the strip still overflows, the controls scroll it without changing the selected tab, and stay in the DOM but disabled at either end so keyboard focus is not lost.
- Arrow keys select tabs and keep the selected tab in view.

---

## Tabbed Navigation (Router-based)

Use when tabs correspond to distinct routes.

```html
<lg-tab-nav-bar label="Section navigation">
  <a lgTabNavBarLink id="tab-1" [isActive]="true" routerLink="overview">Overview</a>
  <a lgTabNavBarLink id="tab-2" routerLink="details">Details</a>
</lg-tab-nav-bar>
<lg-tab-nav-content [selectedTabId]="'tab-1'">
  <router-outlet></router-outlet>
</lg-tab-nav-content>
```

### Overflow behaviour

All links are always rendered in a single row at every screen size. When they do not fit, the left and right controls scroll the row to reveal the next or previous partially hidden link. Scrolling does not change the active tab. The controls stay in the DOM but are disabled (`aria-disabled`) at either end so keyboard focus is not lost, and are not shown when all links fit.

---

## Dos and Don'ts

### Do

- Keep tab labels concise so more options remain visible.
- Use the arrow controls or keyboard to navigate tabs outside the visible window.

### Don't

- Don't rely on tabs wrapping onto additional rows when space is limited.

---

## Inputs

### LgTabsComponent

| Input | Type | Default | Required | Description |
|-------|------|---------|----------|-------------|
| `label` | `string` | `'tabs'` | No | Accessible label for the tab list. |

### LgTabsComponent Outputs

| Output | Type | Description |
|--------|------|-------------|
| `tabEvent` | `EventEmitter<{ index: number }>` | Emitted when the selected tab changes. |

### LgTabNavBarComponent

| Input | Type | Default | Required | Description |
|-------|------|---------|----------|-------------|
| `label` | `string` | `'Tabs'` | No | Accessible label for the navigation tab list. |

### LgTabNavBarLinkDirective

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| `isActive` | `boolean` | `false` | Sets the active state. |
| `isFocused` | `boolean` | `false` | Sets the focus state. |
| `index` | `number` | `0` | Tab index position in the list. |

---

## When to Use vs Alternatives

- Use **Tabs** when users need to switch between sections and all sections are equally important.
- Use **Accordion** when content sections can be hidden to save space but are not equally prominent.
