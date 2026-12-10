---
name: canopy-v47-migration
description: Apply the Canopy v46→v47 breaking changes to an Angular project. Trigger when the user asks to migrate to Canopy v47, upgrade @legal-and-general/canopy from v46, or fix errors after upgrading to v47.
license: MIT
metadata:
  version: '47.0.0'
  source: https://github.com/Legal-and-General/canopy/releases/tag/v47.0.0
---

# Canopy v46 → v47 Migration

When asked to apply this migration, inspect each affected modal and follow the
verification steps at the end.

---

## 1. Modal: provide a header, body and primary action

**What changed:** Modals now require a header, a body and at least one primary
button. Footer content is limited to buttons and button groups. Missing required
content causes a runtime error when the modal initialises; unsupported footer
content is not projected directly into the footer.

**Search for** (in `*.html` and inline templates and test fixtures in `*.ts`):
```
<lg-modal
lgModalTrigger
LgModalService
```

Inspect every `<lg-modal>`, including modals opened programmatically and
conditional or repeated instances. Search for the associated template if a
trigger or service call does not contain the modal itself.

**Update each modal as needed:**

1. Provide `<lg-modal-header>` with a meaningful title and `<lg-modal-body>`
   with the modal's content. Keep these and `<lg-modal-footer>` as direct
   children of `<lg-modal>` so they are projected into the dialog. Preserve the
   existing modal `id`, bindings, events and content. Use a suitable
   `[headingLevel]` for the page.
2. Provide an `<lg-modal-footer>` containing at least one primary
   `<button lg-button>`, either directly or inside `<lg-button-group>`. An
   `lg-button` without a `priority` input defaults to `primary`; it does not
   need an explicit `priority="primary"`. Check bound priorities and
   conditional content at initialisation: a secondary-only footer fails the
   primary-button check. The header's built-in close control is a plain button,
   not an `LgButtonComponent`, and does not satisfy this requirement.
3. The footer directly projects only `button[lg-button]` and
   `lg-button-group`. Move explanatory text and other non-action content into
   the body. Preserve existing button handlers, button types, bindings, labels,
   disabled states and intended behaviour when converting or moving actions.
   Do not assume a link or other non-button action can be converted without
   changing its semantics; retain its destination and behaviour in a suitable
   location, or ask the user how it should be handled.
4. If there is no suitable primary action, ask the user what it should do;
   do not invent an action or handler. Ensure required content and a primary
   button exist when each modal is initialised, including in test fixtures.
   The check searches projected `LgButtonComponent` descendants, but a button
   that is not visibly projected in the footer is not a substitute for a usable
   footer action.
5. Add the needed `LgModalHeaderComponent`, `LgModalBodyComponent`,
   `LgModalFooterComponent`, `LgButtonComponent` and, if used,
   `LgButtonGroupComponent` imports from `@legal-and-general/canopy` to the
   relevant standalone component or test imports, or make them available through
   the application's existing Angular module setup.

**Before:**
```html
<lg-modal id="settings-modal">
  <lg-modal-header [headingLevel]="2">Save settings</lg-modal-header>
  <lg-modal-body>Review your changes.</lg-modal-body>
  <lg-modal-footer>
    <p>Your changes will take effect immediately.</p>
    <button type="button" (click)="saveSettings()">Save settings</button>
  </lg-modal-footer>
</lg-modal>
```

**After:**
```html
<lg-modal id="settings-modal">
  <lg-modal-header [headingLevel]="2">Save settings</lg-modal-header>
  <lg-modal-body>
    Review your changes.
    <p>Your changes will take effect immediately.</p>
  </lg-modal-body>
  <lg-modal-footer>
    <button lg-button type="button" (click)="saveSettings()">Save settings</button>
  </lg-modal-footer>
</lg-modal>
```

> **Automated?** No — inspect and update each modal manually; preserve existing
> actions and ask for clarification when the correct action is unclear.

---

## Verification

1. Read the consumer project's `package.json` `scripts` field to identify its
   build and test commands, such as `build`, `compile`, `type-check`, `test` or
   `test:ci`, using whichever are present.
2. Ask the user to run their build command and confirm there are no template or
   compilation errors. Ask them to run their test command and confirm it passes.
3. Open and exercise each affected modal, including conditional variants, and
   check for runtime errors, visible titles, body content and primary actions.
   Confirm existing actions, navigation, form behaviour and dismissal still
   work, and that no footer content has disappeared.
4. If errors remain, search templates and test fixtures again for missed modals,
   missing imports, required content or primary buttons not present at
   initialisation.
