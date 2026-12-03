import {
  Component,
  ElementRef,
  afterRenderEffect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { FormField, apply, disabled, form } from '@angular/forms/signals';

import { LgHintComponent } from '../../hint';
import { RadioSize, RadioStackBreakpoint } from '../../radio';
import {
  LgSignalCheckboxComponent,
  LgSignalCheckboxGroupComponent,
  LgSignalCheckboxOptionComponent,
} from '../../signal-checkbox';
import { LgSignalDateFieldComponent } from '../../signal-date';
import { LgSignalInputDirective, LgSignalInputFieldComponent } from '../../signal-input';
import {
  LgSignalRadioButtonComponent,
  LgSignalRadioGroupComponent,
} from '../../signal-radio';
import {
  LgSignalSelectDirective,
  LgSignalSelectFieldComponent,
} from '../../signal-select';
import { LgSignalSortCodeDirective, lgSortCodeSchema } from '../../signal-sort-code';
import { CheckboxSize } from '../../toggle';

type ExampleKind =
  | 'select'
  | 'radio'
  | 'segment'
  | 'checkbox'
  | 'checkbox-group'
  | 'filter-single'
  | 'filter-multiple'
  | 'date'
  | 'sort-code';

@Component({
  selector: 'lg-signal-control-example',
  imports: [
    FormField,
    LgHintComponent,
    LgSignalCheckboxComponent,
    LgSignalCheckboxGroupComponent,
    LgSignalCheckboxOptionComponent,
    LgSignalDateFieldComponent,
    LgSignalInputDirective,
    LgSignalInputFieldComponent,
    LgSignalRadioButtonComponent,
    LgSignalRadioGroupComponent,
    LgSignalSelectDirective,
    LgSignalSelectFieldComponent,
    LgSignalSortCodeDirective,
  ],
  template: `
    @switch (kind()) {
      @case ('select') {
        <lg-signal-select-field [block]="block()">
          {{ label() }}
          @if (optional()) {
            <span class="lg-label--optional">(optional)</span>
          }
          @if (hint()) {
            <lg-hint>{{ hint() }}</lg-hint>
          }
          <select lgSignalSelect [formField]="fields.choice">
            @for (option of options(); track option) {
              <option [value]="option">{{ option }}</option>
            }
          </select>
        </lg-signal-select-field>
      }
      @case ('radio') {
        <lg-signal-radio-group [formField]="fields.radioChoice" [inline]="inline()">
          {{ label() }}
          @if (optional()) {
            <span class="lg-label--optional">(optional)</span>
          }
          @if (hint()) {
            <lg-hint>{{ hint() }}</lg-hint>
          }
          <lg-signal-radio-button value="red" [size]="size()">Red</lg-signal-radio-button>
          <lg-signal-radio-button value="yellow" [size]="size()"
            >Yellow <lg-hint>Internal custom text</lg-hint></lg-signal-radio-button
          >
        </lg-signal-radio-group>
      }
      @case ('segment') {
        <lg-signal-segment-group [formField]="fields.choice" [stack]="stack()">
          {{ label() }}
          @if (optional()) {
            <span class="lg-label--optional">(optional)</span>
          }
          @if (hint()) {
            <lg-hint>{{ hint() }}</lg-hint>
          }
          <lg-signal-segment-button value="red">Red</lg-signal-segment-button>
          <lg-signal-segment-button value="yellow">Yellow</lg-signal-segment-button>
          <lg-signal-segment-button value="green">Green</lg-signal-segment-button>
          <lg-signal-segment-button value="blue">Blue</lg-signal-segment-button>
        </lg-signal-segment-group>
      }
      @case ('checkbox') {
        <lg-signal-checkbox [formField]="fields.checked" [size]="size()">
          {{ label() }}
        </lg-signal-checkbox>
      }
      @case ('checkbox-group') {
        <lg-signal-checkbox-group [formField]="fields.choices" [inline]="inline()">
          {{ label() }}
          @if (optional()) {
            <span class="lg-label--optional">(optional)</span>
          }
          @if (hint()) {
            <lg-hint>{{ hint() }}</lg-hint>
          }
          <lg-signal-toggle value="red" [size]="size()">Red</lg-signal-toggle>
          <lg-signal-toggle value="yellow" [size]="size()">Yellow</lg-signal-toggle>
        </lg-signal-checkbox-group>
      }
      @case ('filter-single') {
        <lg-signal-filter-group [formField]="fields.choice">
          {{ label() }}
          <lg-signal-filter-button value="red">Red</lg-signal-filter-button>
          <lg-signal-filter-button value="yellow">Yellow</lg-signal-filter-button>
          <lg-signal-filter-button value="green">Green</lg-signal-filter-button>
          <lg-signal-filter-button value="blue">Blue</lg-signal-filter-button>
        </lg-signal-filter-group>
      }
      @case ('filter-multiple') {
        <lg-signal-filter-multiple-group [formField]="fields.choices">
          {{ label() }}
          @if (hint()) {
            <lg-hint>{{ hint() }}</lg-hint>
          }
          <lg-signal-filter-checkbox value="red">Red</lg-signal-filter-checkbox>
          <lg-signal-filter-checkbox value="yellow">Yellow</lg-signal-filter-checkbox>
          <lg-signal-filter-checkbox value="green">Green</lg-signal-filter-checkbox>
          <lg-signal-filter-checkbox value="blue">Blue</lg-signal-filter-checkbox>
        </lg-signal-filter-multiple-group>
      }
      @case ('date') {
        <lg-signal-date-field [formField]="fields.date">
          {{ label() }}
        </lg-signal-date-field>
      }
      @case ('sort-code') {
        <lg-signal-input-field>
          {{ label() }}
          @if (hint()) {
            <lg-hint>{{ hint() }}</lg-hint>
          }
          <input lgSignalInput lgSignalSortCode [formField]="fields.sortCode" />
        </lg-signal-input-field>
      }
    }
  `,
})
export class SignalControlExampleComponent {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly radioGroup = viewChild(LgSignalRadioGroupComponent);
  private readonly checkboxGroup = viewChild(LgSignalCheckboxGroupComponent);
  private readonly dateField = viewChild(LgSignalDateFieldComponent);
  readonly kind = input.required<ExampleKind>();
  readonly label = input('');
  readonly hint = input('');
  readonly disabled = input(false);
  readonly focus = input(false);
  readonly inline = input(false);
  readonly optional = input(false);
  readonly block = input(false);
  readonly size = input<RadioSize & CheckboxSize>('lg');
  readonly stack = input<RadioStackBreakpoint | undefined>();
  readonly options = input<Array<string>>([ 'Red', 'Blue', 'Green', 'Yellow' ]);
  readonly model = signal({
    choice: '',
    radioChoice: 'red',
    choices: [ 'red' ],
    checked: false,
    date: '',
    sortCode: '',
  });
  readonly fields = form(this.model, path => {
    disabled(path.choice, () => this.disabled() || !this.usesChoice());
    disabled(path.radioChoice, () => this.disabled() || this.kind() !== 'radio');
    disabled(path.choices, () => this.disabled() || !this.usesChoices());
    disabled(path.checked, () => this.disabled() || this.kind() !== 'checkbox');
    disabled(path.date, () => this.disabled() || this.kind() !== 'date');
    disabled(path.sortCode, () => this.disabled() || this.kind() !== 'sort-code');
    apply(path.sortCode, lgSortCodeSchema);
  });

  constructor() {
    afterRenderEffect(() => {
      const group = this.radioGroup() ?? this.checkboxGroup() ?? this.dateField();
      const fieldset = group
        ? this.element.nativeElement.querySelector('fieldset')
        : null;

      if (fieldset) {
        if (this.focus()) {
          fieldset.tabIndex = -1;
          fieldset.focus();
        } else {
          fieldset.removeAttribute('tabindex');
        }

        return;
      }

      if (this.focus()) {
        untracked(() => this.activeField().focusBoundControl());
      }
    });
  }

  private usesChoice(): boolean {
    return [ 'select', 'segment', 'filter-single' ].includes(this.kind());
  }

  private usesChoices(): boolean {
    return [ 'checkbox-group', 'filter-multiple' ].includes(this.kind());
  }

  private activeField() {
    switch (this.kind()) {
      case 'select':
      case 'radio':
      case 'segment':
      case 'filter-single':
        return this.fields.choice();
      case 'checkbox-group':
      case 'filter-multiple':
        return this.fields.choices();
      case 'checkbox':
        return this.fields.checked();
      case 'date':
        return this.fields.date();
      case 'sort-code':
        return this.fields.sortCode();
    }
  }
}

export function renderSignalControlExample(kind: ExampleKind, args: object) {
  return {
    props: { ...args, kind },
    template: `
      <lg-signal-control-example [kind]="kind" [label]="label" [hint]="hint"
        [disabled]="disabled" [focus]="focus" [inline]="inline" [optional]="optional"
        [block]="block" [size]="size" [stack]="stack" [options]="options" />
    `,
  };
}

export const signalControlDefaults = {
  label: 'Colour',
  hint: '',
  disabled: false,
  focus: false,
  inline: false,
  optional: false,
  block: false,
  size: 'lg',
  stack: undefined,
  options: [ 'Red', 'Blue', 'Green', 'Yellow' ],
};
