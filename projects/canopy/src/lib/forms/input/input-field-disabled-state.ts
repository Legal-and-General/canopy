import { InjectionToken } from '@angular/core';

export interface LgInputFieldDisabledState {
  /**
   * Reads the live disabled state of the field's control. A function rather than a
   * `Signal`, because reactive-forms controls are not signal-based; signal-based fields
   * can provide a `computed` so buttons in OnPush views update when it changes.
   */
  readonly isDisabled: () => boolean;
}

export const LG_INPUT_FIELD_DISABLED_STATE = new InjectionToken<LgInputFieldDisabledState>(
  'LG_INPUT_FIELD_DISABLED_STATE',
);
