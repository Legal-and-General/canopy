---
name: canopy-card
description: Best practices for the Canopy Card component. Trigger when using lg-card, LgCardComponent, or related card sub-components in an Angular project using Canopy.
license: MIT
metadata:
  source: https://github.com/Legal-and-General/canopy/tree/master/projects/canopy/src/lib/card/docs/card/guide.mdx
---

# Canopy Card — Best Practices

This skill provides usage guidance, design constraints, and input reference for the Canopy `lg-card` component and related patterns from `@legal-and-general/canopy`.

Apply this skill whenever you use `lg-card` or any `LgCard*` component.

---

## Import

```ts
import {
  LgCardComponent,
  LgCardContentComponent,
  LgCardHeaderComponent,
  LgCardFooterComponent,
  LgCardTitleComponent,
  LgCardSubtitleComponent,
  LgCardSubheadingComponent,
  LgCardNavigationTitleComponent,
  LgCardGroupComponent,
  LgCardToggableContentComponent,
  LgCardContentInnerDataPointsComponent,
  LgCardHeroImageComponent,
} from '@legal-and-general/canopy';
```

---

## Basic Usage

```html
<lg-card>
  <lg-card-content>
    Your content here. <a href="#">Test link</a>.
  </lg-card-content>
</lg-card>
```

---

## Card with Title

```html
<lg-card>
  <lg-card-header>
    <lg-card-title [headingLevel]="2">Card Title</lg-card-title>
  </lg-card-header>
  <lg-card-content>
    <p>Card body text.</p>
  </lg-card-content>
</lg-card>
```

---

## Footer Actions

`lg-card-footer` accepts `lg-button-group`, `a`, `button` and `lg-link-menu` as direct children.

- **One fixed action:** place it directly in the footer. A button group adds nothing for a single action that is always shown.
- **Two or more related actions:** wrap them in `lg-button-group`, with only one `primary`.
- **An action that is sometimes joined by a second:** `lg-button-group` is acceptable, so the layout is the same whether or not the second action is shown.
- Use `<button lg-button>` for an action on the page, and `<a lg-button>` with `routerLink` only when navigating to a route.

```html
<!-- One fixed action -->
<lg-card-footer>
  <button lg-button type="button" priority="primary">Continue</button>
</lg-card-footer>

<!-- One fixed action that navigates to a route -->
<lg-card-footer>
  <a lg-button priority="primary" routerLink="/next-step">Continue</a>
</lg-card-footer>

<!-- Two related actions -->
<lg-card-footer>
  <lg-button-group>
    <button lg-button type="button" priority="primary">Continue</button>
    <button lg-button type="button" priority="secondary">Back</button>
  </lg-button-group>
</lg-card-footer>
```

---

## Card Patterns

### Promo Card

Use the standard Card component with `variant="promo"` for promotional content. The standalone Promo Card component is deprecated. Keep promotional content brief and consistent across cards in a group.

#### Hero image and pictogram layout

When using `LgOrientationDirective`, cards support vertical and horizontal layouts only. Do not use reverse orientations.

#### Promotion Card with Hero Image

```html
<lg-card
  lgMarginBottom="6"
  lgPadding="none"
  variant="promo"
  [lgOrientation]="{ sm: 'vertical', md: 'horizontal', lg: 'horizontal' }">
  <lg-card-hero-img [cover]="true" [src]="imageUrl"></lg-card-hero-img>
  <lg-card-content>
    <h3 lgMarginBottom="2" class="lg-font--expressive">{{ title }}</h3>
    <p lgMarginBottom="6">{{ description }}</p>
    <a href="#">{{ linkText }}</a>
  </lg-card-content>
</lg-card>
```

#### Promotion Card with Pictogram

Use a pictogram instead of an image for promotional content:

```html
<lg-card
  lgMarginBottom="6"
  variant="promo"
  [lgOrientation]="{ sm: 'vertical', md: 'horizontal', lg: 'horizontal' }">
  <lg-card-hero-img>
    <lg-pictogram [name]="iconName" size="lg" [hasFill]="false"></lg-pictogram>
  </lg-card-hero-img>
  <lg-card-content>
    <h3 lgMarginBottom="2" class="lg-font--expressive">{{ title }}</h3>
    <p lgMarginBottom="6">{{ description }}</p>
    <a href="#">{{ linkText }}</a>
  </lg-card-content>
</lg-card>
```

#### Promotion Layout: Single Card

```html
<div lgContainer>
  <div lgRow>
    <div lgColSm="12">
      <lg-card
        lgMarginBottom="6"
        lgPadding="none"
        variant="promo"
        [lgOrientation]="{ sm: 'vertical', md: 'horizontal', lg: 'horizontal' }">
        <lg-card-hero-img [cover]="true" [src]="imageUrl"></lg-card-hero-img>
        <lg-card-content>
          <h3 lgMarginBottom="2" class="lg-font--expressive">{{ title }}</h3>
          <p lgMarginBottom="6">{{ description }}</p>
          <a href="#">{{ linkText }}</a>
        </lg-card-content>
      </lg-card>
    </div>
  </div>
</div>
```

#### Promotion Layout: Two Cards

```html
<div lgContainer>
  <div lgRow>
    <div lgColSm="12" lgColLg="6">
      <lg-card
        lgMarginBottom="6"
        lgPadding="none"
        variant="promo"
        [lgOrientation]="{ sm: 'vertical', md: 'horizontal', lg: 'vertical' }">
        <lg-card-hero-img [cover]="true" [src]="imageUrl"></lg-card-hero-img>
        <lg-card-content>
          <h3 lgMarginBottom="2" class="lg-font--expressive">{{ title }}</h3>
          <p lgMarginBottom="6">{{ description }}</p>
          <a href="#">{{ linkText }}</a>
        </lg-card-content>
      </lg-card>
    </div>
    <div lgColSm="12" lgColLg="6">
      <!-- Second card with same structure -->
    </div>
  </div>
</div>
```

#### Promotion Layout: Three Cards

```html
<div lgContainer>
  <div lgRow>
    <div lgColSm="12" lgColLg="4">
      <lg-card
        lgMarginBottom="6"
        lgPadding="none"
        variant="promo"
        [lgOrientation]="{ sm: 'vertical', md: 'horizontal', lg: 'vertical' }">
        <lg-card-hero-img [cover]="true" [src]="imageUrl"></lg-card-hero-img>
        <lg-card-content>
          <h3 lgMarginBottom="2" class="lg-font--expressive">{{ title }}</h3>
          <p lgMarginBottom="6">{{ description }}</p>
          <a href="#">{{ linkText }}</a>
        </lg-card-content>
      </lg-card>
    </div>
    <!-- Repeat for remaining cards -->
  </div>
</div>
```

#### Promotion Layout: Magazine (Mixed Image and Pictogram)

For magazine-style layouts with a separator, combine image and pictogram promotions:

```html
<div lgContainer>
  <div lgRow>
    <div lgCol="12">
      <lg-separator variant="dotted" lgMarginTop="none"></lg-separator>
    </div>
    <!-- Three cards with images -->
    <div lgColSm="12" lgColLg="4">
      <!-- Card with hero image -->
    </div>
    <!-- Continue with 2 more image cards -->
  </div>
  <div lgRow>
    <div lgCol="12">
      <lg-separator variant="dotted" lgMarginTop="none"></lg-separator>
    </div>
    <!-- Two cards with pictograms -->
    <div lgColSm="12" lgColLg="6">
      <lg-card
        lgMarginBottom="6"
        variant="promo"
        [lgOrientation]="{ sm: 'vertical', md: 'horizontal', lg: 'vertical' }">
        <lg-card-hero-img>
          <lg-pictogram [name]="iconName" size="lg" [hasFill]="false"></lg-pictogram>
        </lg-card-hero-img>
        <lg-card-content>
          <h3 lgMarginBottom="2" class="lg-font--expressive">{{ title }}</h3>
          <p lgMarginBottom="6">{{ description }}</p>
          <a href="#">{{ linkText }}</a>
        </lg-card-content>
      </lg-card>
    </div>
  </div>
</div>
```

### Navigation Card

Use `LgCardNavigationTitleComponent` inside `lg-card-header` with the `interactive` variant. The link target and icon are determined from the `link` input:

```html
<lg-card variant="interactive">
  <lg-card-header>
    <lg-card-navigation-title
      [headingLevel]="3"
      title="Go to next page"
      link="/next-page">
    </lg-card-navigation-title>
  </lg-card-header>
  <lg-card-content>
    <p>Card body text.</p>
  </lg-card-content>
</lg-card>
```

### Card with Data Points

Wrap data-point components in `LgCardContentInnerDataPointsComponent` for correct layout:

```html
<lg-card>
  <lg-card-content>
    <lg-card-content-inner-data-points>
      <lg-data-point>...</lg-data-point>
    </lg-card-content-inner-data-points>
  </lg-card-content>
</lg-card>
```

### Card Group

Wrap adjacent cards in an element with the `lg-card-group` attribute inside an `lgCol="12"` column so they share a height and stack predictably:

```html
<div lgContainer>
  <div lgRow>
    <div lgCol="12">
      <aside lg-card-group>
        <lg-card>...</lg-card>
        <lg-card>...</lg-card>
      </aside>
    </div>
  </div>
</div>
```

### Show More Card

Use `LgCardToggableContentComponent` with the `lgButtonToggle` directive:

```html
<lg-card>
  <lg-card-content>
    <p>Always visible content.</p>
    <lg-card-toggable-content [isActive]="isToggleActive">
      <p>Hidden content revealed on toggle.</p>
    </lg-card-toggable-content>
    <button lgButtonToggle (toggleActive)="toggleActive($event)">Show more</button>
  </lg-card-content>
</lg-card>
```

---

## Inputs and Outputs

### `LgCardComponent`

| Input     | Type          | Default   | Description                                                   |
| --------- | ------------- | --------- | ------------------------------------------------------------- |
| `variant` | `CardVariant` | `default` | Card appearance: `default`, `promo`, or `interactive`.       |

### `LgCardHeroImageComponent`

| Input   | Type      | Default | Description                                 |
| ------- | --------- | ------- | ------------------------------------------- |
| `cover` | `boolean` | `false` | Displays `src` as a background cover image. |
| `src`   | `string`  | n/a     | Image URL.                                  |
| `alt`   | `string`  | `''`    | Alt text for a normal image.                |

For cover images, use a large square image with the focal point near the centre to reduce cropping. For normal images, the guide recommends a 3:2 aspect ratio, such as 600 × 400. Add pictograms as projected content inside `lg-card-hero-img`.

### `LgCardTitleComponent` and `LgCardSubheadingComponent`

### Heading and navigation inputs

`LgCardTitleComponent` and `LgCardSubheadingComponent` require `headingLevel` (`number`, 1–6). It changes heading semantics only; visual styling remains consistent.

`LgCardNavigationTitleComponent` requires `headingLevel` (`number`, 1–6), `title` (`string`), and `link` (`string`). It also accepts optional `queryParams` (`Params`) and `queryParamsHandling` (`QueryParamsHandling`).

Heading level changes semantics only; the visual styling remains consistent.

### `LgCardNavigationTitleComponent`

| Input                  | Type                  | Default | Required |
| ---------------------- | --------------------- | ------- | -------- |
| `headingLevel`         | `number` (1–6)        | n/a     | Yes      |
| `title`                | `string`              | `''`    | Yes      |
| `link`                 | `string`              | `''`    | Yes      |
| `queryParams`          | `Params`               | `null`  | No       |
| `queryParamsHandling`  | `QueryParamsHandling` | `null`  | No       |

Output: `linkClickedEvent` emits `void` when the link is clicked.

---

## Dos and Don'ts

### Do

1. **Do** group content about one idea or concept in each card.
2. **Do** use cards for related mixed content, data previews, promotions, or support routes, not as a substitute for the page.
3. **Do** keep text brief, ideally under 100 characters.
4. **Do** use the card title as the primary link for interactive cards to support screen-reader users.
5. **Do** give adjacent cards in a row equal heights by wrapping them in `lg-card-group`.
6. **Do** place cards directly on the page background and use subtle or bold tones sparingly.
7. **Do** choose footer buttons or links by their action: use a button for an action on the current page and a link for navigation.

### Don't

1. **Don't** overfill a card or cover more than one subject.
2. **Don't** use shadows; they are no longer part of the Canopy design system.
3. **Don't** nest cards inside other cards or content areas.
4. **Don't** use cards for full-page content, simple uniform lists, or search results; use a content area, list, or table as appropriate.
5. **Don't** put actions in inline text links within the card description; contain actions in the header or footer.
6. **Don't** use cards to create cluttered or confusing layouts.

---

## Variant and orientation notes

- `LgCardComponent` supports `variant="default" | "promo" | "interactive"`.
- Cards are top-level containers and must not be nested within content areas.
- Vertical layouts suit 2-up or 3-up grids; horizontal layouts suit full-width cards.
- Cards default to blue colour mode, neutral tonal mode, and a white background. Use colour and subtle or bold tone modes to add a coloured background, sparingly.

---

## Component reference

### LgCardComponent

Main card container. Accepts `variant` input (`default`, `promo`, `interactive`).

### LgCardHeroImageComponent

Contains hero image or pictogram content.

Inputs: `cover` (`boolean`, default `false`), `src` (`string`), `alt` (`string`, default `''`).

### LgCardNavigationTitleComponent

Navigation title and link component for interactive cards.

Inputs: `headingLevel`, `title`, `link`, `queryParams`, `queryParamsHandling`.

Outputs: `linkClickedEvent`.

### LgCardContentInnerDataPointsComponent

Tertiary layout section for arranging data points in card content.

### LgCardGroupComponent

Attribute directive (`[lg-card-group]`) to group 2+ cards with equal heights across breakpoints.

