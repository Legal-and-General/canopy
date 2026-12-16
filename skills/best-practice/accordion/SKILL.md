---
name: canopy-accordion
description: Best practices for Canopy accordions, including usage, variants, group behaviour, header actions, global controls, lazy content and content-area composition. Trigger when using accordion components or adding expandable sections, progressive disclosure panels or FAQ layouts in an Angular project using Canopy.
license: MIT
metadata:
  source: https://github.com/Legal-and-General/canopy/tree/master/projects/canopy/src/lib/accordion/docs/guide.mdx
---

# Canopy Accordion — Best Practices

This skill provides usage guidance, dos and don'ts, and input reference for the Canopy `lg-accordion` component from `@legal-and-general/canopy`.

Apply this skill whenever you use `LgAccordionComponent`, `LgAccordionItemComponent`, or `LgAccordionPanelHeadingComponent`.

---

## Import

```ts
import { AsyncPipe } from '@angular/common';
import {
  LgAccordionComponent,
  LgAccordionItemComponent,
  LgAccordionItemContentDirective,
  LgAccordionPanelHeadingComponent,
  LgButtonComponent,
  LgIconComponent,
  LgMarginDirective,
} from '@legal-and-general/canopy';
```

Add the items used by your template to your standalone component's `imports` array.
Include `AsyncPipe` for the async binding below, `LgAccordionItemContentDirective`
for lazy content, `LgIconComponent` for icons, `LgMarginDirective` for `lgMarginTop`
and `LgButtonComponent` for the styled button.

---

## Basic Usage

```html
<lg-accordion [headingLevel]="2">
  <lg-accordion-item [isActive]="isActive" (opened)="handleItemOpened()" (closed)="handleItemClosed()">
    <lg-accordion-panel-heading>Item 1</lg-accordion-panel-heading>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua.</p>
  </lg-accordion-item>
  <lg-accordion-item>
    <lg-accordion-panel-heading>Item 2</lg-accordion-panel-heading>
    <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi
      ut aliquip ex ea commodo consequat. Duis aute irure dolor in
      reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
      pariatur.</p>
    <button lg-button lgMarginTop="4" priority="primary">
      Test primary button
    </button>
  </lg-accordion-item>
  <lg-accordion-item (opened)="loadDynamicContent()">
    <lg-accordion-panel-heading>Item 3</lg-accordion-panel-heading>

    <ng-template lgAccordionItemContent>
      <app-dynamic-component [content]="dynamicContentItems$ | async">
          An example component that loads data from the network when this panel is opened.
      </app-dynamic-component>
    </ng-template>
  </lg-accordion-item>
  <lg-accordion-item>
    <lg-accordion-panel-heading><lg-icon name="news"></lg-icon>Item 4</lg-accordion-panel-heading>
    <p>An example of for an accordion panel heading with a decorative icon</p>
  </lg-accordion-item>
</lg-accordion>
```

Treat all panels as closed by default. Set `[isActive]="true"` explicitly on any
item you want initially open; the first item is not opened automatically.
Allow multiple open panels by default, or set `[multi]="false"` on the group to
keep only one panel open at a time.

Use HTML or Angular components for panel content, including links, forms, tables
and images. Keep essential information visible outside the accordion.

## Usage Guidance

- Use accordions to hide secondary information and make pages easier to scan.
- Place accordions inside containers where they can inherit the correct visual mode.
- Use contextual, concise headings; add a status icon or badge when it helps users
  decide which section to open.
- Use accordions for related sections, not for multi-step forms. Use separate pages
  to keep a complex task flow linear.
- Never hide information or primary calls to action that every user needs to complete
  a primary task.
- Do not nest accordions. Nested sections create confusing navigation, particularly
  for screen reader users.

## Variants

- **Standard:** Use a title with the standard chevron toggle.
- **Decorative icon:** Add an `lg-icon` to the panel heading. Without
  `lgAccordionHeadingActions`, Canopy places the icon on the left, the label in the
  middle and the chevron on the right. When header actions are present, the chevron
  stays on the left. Let long labels wrap naturally; do not add manual positioning or
  spacing overrides.
- **Header controls:** Use the dedicated header action slot for links or buttons that
  let users act without expanding the section. The guide describes this variant as
  supporting one or two optional actions.
- **Status indicators:** Use non-interactive badges or pictograms in the header to
  show context such as "Complete" or "In progress".

## Accordion Group Behaviour

- **Multi-expand (default):** Several sections can remain open at once. Use this when
  users may need to compare content across sections.
- **Single-expand:** Set `[multi]="false"` to close the other open section when a user
  opens one. Use this to reduce page length and focus attention on one task.
- All items start closed. Set `[isActive]="true"` on each item that should start open;
  the first item is not opened automatically.

For long multi-expand lists, provide a "Show all" / "Hide all" control above the
group so users can reveal every section for comparison.

The panel using `lgAccordionItemContent` in the example is initialised only when
first opened. Use `lgAccordionItemContent`, not `lgAccordionContent`. Once
initialised, content is retained when the item closes and reopens; do not rely on
closing the panel to destroy its components or reset their state.

**Panel heading with icon:**

```html
<lg-accordion-panel-heading><lg-icon name="news"></lg-icon>Item 4</lg-accordion-panel-heading>
<p>An example of for an accordion panel heading with a decorative icon</p>
```

Use a supported `lg-icon` name. When a decorative icon is present and no
`lgAccordionHeadingActions` container exists, let Canopy place the decorative icon
on the left, the label in the middle and the chevron on the right. Otherwise, the
chevron stays on the left, before the optional decorative icon and label. Allow
long labels to wrap; both icons align with the first line, so do not add manual
positioning or spacing overrides.

---

## Header Actions

Place secondary header links or buttons in a container marked with
`lgAccordionHeadingActions`. This is a content-projection marker, not a directive
you need to import. Keep actions outside the heading's toggle button; activating
an action does not expand or collapse the panel.

```html
<lg-accordion-panel-heading>
  Item 1
  <div lgAccordionHeadingActions>
    <a lg-button priority="link" [backIcon]="true" href="#favourite">
      <lg-icon name="star-outline" />
      Favourite
    </a>
    <a lg-button priority="link" [backIcon]="true" href="#delete">
      <lg-icon name="trash" />
      Delete
    </a>
  </div>
</lg-accordion-panel-heading>
```

Replace the placeholder destinations with your application's destinations or use
buttons with action handlers for non-navigation operations. Use `[backIcon]="true"`
with link-priority buttons to place the supplied icon before the text.

Let the actions occupy their own row on mobile. From the `md` breakpoint, actions
sit to the right when space permits and can wrap when space is limited.

---

## In a Content Area

Also import `LgContentAreaComponent`, `LgContentAreaHeaderComponent`,
`LgContentAreaTitleComponent`, `LgContentAreaContentComponent` and
`LgColourDirective` from `@legal-and-general/canopy` and add them to your
component's `imports` array.

Place the accordion inside `lg-content-area-content`, and apply the colour mode
and theme to `lg-content-area`. Nest the accordion headings below the content-area
title in the heading hierarchy.

Choose a mode of `blue`, `green`, `red` or `yellow` and a theme of `neutral`,
`neutral-inverse`, `subtle` or `bold`. Let the accordion inherit its styling from
the content area rather than adding custom colours.

For an application-level Show all / Hide all control, use a secondary button and
enable `[multi]="true"` on the group. Track actual item state through the `opened`
and `closed` outputs so the control stays accurate after individual items are
toggled. The Storybook example uses the `add` icon when showing all and `minus` when
hiding all. Do not assume the accordion group exposes an expand-all method.

---

## LgAccordionComponent Inputs

| Input | Type | Default | Required | Description |
|-------|------|---------|----------|-------------|
| `headingLevel` | `number` | n/a | Yes | Semantic heading level for all panel headings: `1`, `2`, `3`, `4`, `5`, `6`. |
| `multi` | `boolean` | `true` | No | When `false`, only one panel may be open at a time. |

---

## LgAccordionItemComponent

### Inputs

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| `isActive` | `boolean` | `false` | Whether the panel is open. |

### Outputs

| Output | Type | Description |
|--------|------|-------------|
| `opened` | `EventEmitter<void>` | Emitted when the panel opens. |
| `closed` | `EventEmitter<void>` | Emitted when the panel closes. |

---

## Dos and Don'ts

### Do

1. **Do** use clear, concise headings that accurately describe the panel content.
2. **Do** use accordions to hide secondary information from view.
3. **Do** use the header action slot for secondary tasks related to that section.
4. **Do** provide Show all / Hide all controls for long accordion lists.
5. **Do** place the accordion inside a container that provides the correct visual mode.

### Don't

1. **Don't** hide critical information or primary calls to action that all users need.
2. **Don't** nest accordions or hide required confirmations, terms acceptance or
  controls needed to continue inside an accordion. <!-- from documentation image -->
3. **Don't** overload the header with controls or badges; the guide recommends a
  single primary action or indicator to maintain clarity and layout integrity.

---

## Interaction and Accessibility

- Let Canopy animate panel height and bottom padding using `--animation-duration`
  and `--animation-fn`; do not add a background-colour transition to represent
  opening or closing. The chevron retains its animated rotation.
- Preserve the built-in reduced-motion behaviour and immediate panel changes in
  browsers without discrete-transition support.
- Rely on the built-in hidden state and `inert` binding to exclude closed controls
  from interaction; do not override these protections.
- Expect clipping during the transition and visible overflow once expansion
  finishes. Other ancestor containers can still impose clipping or stacking
  constraints; do not add permanent overflow clipping to the panel.
- Preserve the toggle's keyboard operation, link-style focus outline and automatic
  `aria-expanded`, `aria-controls` and panel labelling. Do not replace them with
  click-only heading elements or remove focus indicators.
- Use `headingLevel` to fit the surrounding page hierarchy; do not choose a heading
  level solely for its visual size.

---

## When to Use vs Alternatives

- Use an **Accordion** (over Details) when there are multiple related sections of content.
- Use **Tabs** when there is a large amount of content and switching between sections is a core interaction.
- For a single collapsible section, use the **Details** component instead.
